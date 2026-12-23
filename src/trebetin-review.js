import {southInfillReview} from './south-infill-review.js'
import {eastPocketReview} from './east-pockets-review.js'
import {northGap50Review} from './north-gap-50-review.js'
import {townWestReview} from './town-west-review.js'
import {centerInfillReview} from './center-infill-review.js'
import {northIndustrialReview} from './prazska-industry-review.js'
import {westGapReview} from './west-gap-review.js'
import {prazskaStredReview} from './prazska-stred-review.js'
import {straniReview} from './strani-potucky-review.js'
import {smrNorthReview} from './smrzov-sever-review.js'
export {smrNorthReview}
import {smrSouthReview} from './smrzov-jih-review.js'
export {smrSouthReview}
import {babReview} from './babolky-review.js'
export {babReview}
import {podReview} from './podoli-review.js'
export {podReview}
import {kladEastReview} from './kladoruby-vychod-review.js'
export {kladEastReview}
import {kladReview} from './kladoruby-zapad-review.js'
export {kladReview}
import {kochReview} from './kochov-review.js'
export {kochReview}
import {novChReview} from './novici-chlum-review.js'
export {novChReview}
import {jasReview} from './jasinov-review.js'
export {jasReview}
import {zabReview} from './zabludov-review.js'
export {zabReview}
import {lhoKneReview} from './lhota-knezevisko-review.js'
export {lhoKneReview}
import {mezReview} from './meziricko-review.js'
export {mezReview}
import {borSlatReview} from './borova-slatinka-review.js'
export {borSlatReview}
import {kroupVysluniReview} from './kroupka-vysluni-review.js'
export {kroupVysluniReview}
import {zastChalZahrReview} from './zastavky-chaloupky-zahrady-review.js'
export {zastChalZahrReview}
import {bartKostelReview} from './bartova-kostel-review.js'
export {bartKostelReview}
import {martHajReview} from './martinu-hajku-review.js'
export {martHajReview}
import {klevetovReview} from './klevetov-review.js'
export {klevetovReview}
import {zbonekReview} from './zbonek-review.js'
export {zbonekReview}
import {brnBrahmReview} from './brnenska-brahmsova-review.js'
export {brnBrahmReview}
import {albertAreaReview} from './albert-area-review.js'
import {capReview} from './capkova-nove-mesto-review.js'
import {manNerReview} from './manesova-nerudova-review.js'
import {hasJirReview} from './haska-jiraskova-review.js'
import {komBezReview} from './komenskeho-bezrucova-review.js'
import {sections as rekreacni} from './trebetin-review-rekreacni.js'
import {sections as pricni} from './trebetin-review-pricni.js'
import {sections as inner} from './trebetin-review-inner.js'
import {sections as spur} from './trebetin-review-spur.js'
import {sections as polni} from './polni-review-polni.js'
import {sections as creek} from './polni-review-creek.js'
import {sections as west} from './polni-review-west.js'
import {sections as hlinikach} from './polni-review-hlinikach.js'
import {sections as squareBranches} from './cihelna-review-square.js'
import {sections as chapelSide} from './cihelna-review-chapel.js'
import {sections as cihelna} from './cihelna-review-cihelna.js'
import {sections as cihelnaSpur} from './north-review-spur.js'
import {sections as housing} from './north-review-housing.js'
import {sections as countryTrack} from './north-review-track.js'
import {sections as connector} from './north-review-connector.js'
import {sections as pricniEnd} from './pricni-review-pricni.js'
import {sections as jeviv} from './pricni-review-jeviv.js'
import {sections as havir} from './pricni-review-havir.js'
import {sections as krchnak} from './pricni-review-krchnak.js'

import {havirnaReview} from './havirna-review.js'
import {havirnaWestNorthReview} from './havirna-west-north-review.js'
import {jevicskaNorthReview} from './jevicska-north-review.js'
import {northInfillReview} from './north-infill-review.js'
import {jevicskaTownReview} from './jevicska-town-review.js'
import {vDomkachEastReview} from './v-domkach-east-review.js'
import {devatehoKvetnaReview} from './devateho-kvetna-review.js'
import {uKoupalisteReview} from './u-koupaliste-review.js'
import {rekreacniAbovePoolReview} from './rekreacni-above-pool-review.js'
import {krchnakaResidentialReview} from './krchnaka-residential-review.js'
import {purkynovaEastReview} from './purkynova-east-review.js'
import {smetanovaReview} from './smetanova-review.js'
import {alsovaBocniReview} from './alsova-bocni-review.js'
import {vyhlidkaStredniReview} from './vyhlidka-stredni-review.js'
import {kratkaNovaReview} from './kratka-nova-review.js'
import {sadovaKlasterReview} from './sadova-klaster-review.js'
import {albinaReview} from './albina-review.js'
import {druzstevniReview} from './druzstevni-review.js'
export {capReview,manNerReview,hasJirReview,komBezReview,druzstevniReview,albinaReview,sadovaKlasterReview,kratkaNovaReview,vyhlidkaStredniReview,alsovaBocniReview,smetanovaReview,purkynovaEastReview,krchnakaResidentialReview,rekreacniAbovePoolReview,uKoupalisteReview,devatehoKvetnaReview,vDomkachEastReview,havirnaReview,havirnaWestNorthReview,jevicskaNorthReview,northInfillReview,jevicskaTownReview}

export const trebetinReview=[...rekreacni,...pricni,...inner,...spur]
export const polniReview=[...polni,...creek,...west,...hlinikach]
export const cihelnaReview=[...squareBranches,...chapelSide,...cihelna]
export const northReview=[...cihelnaSpur,...housing,...countryTrack,...connector]
export const pricniReview=[...pricniEnd,...jeviv,...havir,...krchnak]
export const newTown50Review=[...northGap50Review,...eastPocketReview,...centerInfillReview,...townWestReview,...southInfillReview]
export const streetPatchSections=[...trebetinReview,...polniReview,...cihelnaReview,...northReview,...pricniReview,...havirnaReview,...havirnaWestNorthReview,...jevicskaNorthReview,...northInfillReview,...jevicskaTownReview,...vDomkachEastReview,...devatehoKvetnaReview,...uKoupalisteReview,...rekreacniAbovePoolReview,...krchnakaResidentialReview,...purkynovaEastReview,...smetanovaReview,...alsovaBocniReview,...vyhlidkaStredniReview,...kratkaNovaReview,...sadovaKlasterReview,...albinaReview,...druzstevniReview,...komBezReview,...hasJirReview,...manNerReview,...capReview,...albertAreaReview,...brnBrahmReview,...zbonekReview,...klevetovReview,...martHajReview,...bartKostelReview,...zastChalZahrReview,...kroupVysluniReview,...borSlatReview,...mezReview,...lhoKneReview,...zabReview,...jasReview,...novChReview,...kochReview,...kladReview,...kladEastReview,...podReview,...babReview,...smrSouthReview,...smrNorthReview,...straniReview,...northIndustrialReview,...westGapReview,...prazskaStredReview,...newTown50Review]
export const latestMainTownReview=[...straniReview,...northIndustrialReview,...westGapReview,...prazskaStredReview]
export {straniReview,northIndustrialReview,westGapReview,prazskaStredReview}
const combine=key=>streetPatchSections.flatMap(section=>section[key]??[])
export const reviewWalks=combine('walks')
export const reviewSurfaces=combine('surfaces')
export const reviewSheds=combine('sheds')
export const reviewHouses=combine('houses')
export const reviewHedges=combine('hedges')
export const reviewPlanting=combine('planting')
export const reviewRuts=new Map(combine('ruts').map(r=>[r.roadId,r]))
export const reviewFlatRoofs=new Set(combine('flatRoofs'))

export const reviewLightRoadSpans=new Map(combine('lightRoadSpans').map(q=>[q.roadId,q]))
