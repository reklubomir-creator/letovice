"""Resample the 5 m ČÚZK DMR 5G crop onto local grids in metre coordinates."""
import pyproj,rasterio
import numpy as np
from scipy.ndimage import map_coordinates,gaussian_filter
from pathlib import Path
src=rasterio.open('raw/terrain.tif')
heights=src.read(1)
project=pyproj.Transformer.from_crs(4326,5514,always_xy=True)
def write(name,x0,y0,x1,y1,step):
    y,x=np.mgrid[y0:y1+1:step,x0:x1+1:step]
    X,Y=project.transform(16.574317+x/72360,49.546680-y/111230)
    a=src.transform
    Z=map_coordinates(heights,[(Y-a.f)/a.e-.5,(X-a.c)/a.a-.5],order=1,mode='nearest')
    assert np.min(Z)>290 and np.max(Z)<700
    # Zigzag-free horizontal delta, 25 cm samples. Decode via cumulative sum.
    z=np.rint(Z*4).astype('<i2')
    print(name,x.shape,Z.min(),Z.max(),Z[-y0//step,-x0//step])
    z[:,1:]=z[:,1:]-z[:,:-1]
    Path('data/'+name+'.bin').write_bytes(z.tobytes())
write('relief',-5900,-7850,5550,4100,10)
write('valley',-1600,-1600,1300,1600,5)
