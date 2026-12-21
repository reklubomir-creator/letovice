import {sections as rekreacni} from './trebetin-review-rekreacni.js'
import {sections as pricni} from './trebetin-review-pricni.js'
import {sections as inner} from './trebetin-review-inner.js'
import {sections as spur} from './trebetin-review-spur.js'

export const trebetinReview=[...rekreacni,...pricni,...inner,...spur]
const combine=key=>trebetinReview.flatMap(section=>section[key]??[])
export const reviewWalks=combine('walks')
export const reviewSurfaces=combine('surfaces')
export const reviewSheds=combine('sheds')
export const reviewHedges=combine('hedges')
export const reviewPlanting=combine('planting')
export const reviewRuts=new Map(combine('ruts').map(r=>[r.roadId,r]))
