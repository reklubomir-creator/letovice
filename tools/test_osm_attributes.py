import unittest
from pathlib import Path
from tempfile import TemporaryDirectory
from osm_attributes import import_attributes, tags_of

class AttributesTest(unittest.TestCase):
    def test_namespace_and_topology(self):
        xml = """<osm version="0.6">
        <node id="1" lat="49.546" lon="16.574" user="private">
          <tag k="entrance" v="main"/><tag k="contact:phone" v="private"/>
        </node>
        <node id="2" lat="49.547" lon="16.574"/>
        <node id="3" lat="49.548" lon="16.574"/>
        <way id="1"><nd ref="1"/><nd ref="2"/><tag k="highway" v="residential"/><tag k="width" v="5.5"/></way>
        <way id="2"><nd ref="2"/><nd ref="3"/></way>
        <relation id="1"><member type="way" ref="1" role="from"/><member type="node" ref="2" role="via"/>
          <member type="way" ref="2" role="to"/><tag k="type" v="restriction"/><tag k="restriction" v="no_left_turn"/>
        </relation>
        <node id="4" lat="50" lon="16"><tag k="amenity" v="bench"/></node>
        <node id="5" lat="49.546" lon="16.575"><tag k="shop" v="bakery"/><tag k="opening_hours" v="Mo-Fr 07:00-17:00"/><tag k="website" v="https://example.org"/></node>
        <node id="6" lat="49.546" lon="16.575"><tag k="emergency" v="fire_hydrant"/></node>
        <way id="7"><nd ref="1"/><nd ref="2"/><nd ref="3"/><nd ref="1"/><tag k="building" v="yes"/><tag k="roof:shape" v="gabled"/><tag k="height" v="9 m"/></way>
        </osm>"""
        with TemporaryDirectory() as d:
            f=Path(d)/"extract.osm"
            f.write_text(xml,encoding="utf-8")
            result=import_attributes([f])
        o=result["objects"]
        self.assertEqual(o["node"]["1"]["tags"],{"entrance":"main"})
        self.assertEqual(o["way"]["1"]["tags"]["width"],"5.5")
        self.assertEqual(o["way"]["2"]["nodes"],[2,3])
        self.assertEqual(o["relation"]["1"]["members"],[["way",1,"from"],["node",2,"via"],["way",2,"to"]])
        self.assertNotIn("4",o["node"])
        self.assertEqual(o["node"]["5"]["tags"]["opening_hours"],"Mo-Fr 07:00-17:00")
        self.assertIn("furniture",o["node"]["6"]["categories"])
        self.assertEqual(o["way"]["7"]["tags"]["roof:shape"],"gabled")
        self.assertEqual(result["counts"]["entrances"],1)

    def test_privacy_and_missing_values(self):
        self.assertEqual(tags_of({"building":"yes","contact:website":"https://example.org","email":"a@b","note":"abc"}),{"building":"yes"})
        self.assertEqual(tags_of({"railway":"rail","railway:signal:direction":"forward"}),{"railway":"rail","railway:signal:direction":"forward"})

if __name__=="__main__":
    unittest.main()
