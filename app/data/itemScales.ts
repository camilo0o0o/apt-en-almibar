// Static scale multiplier per item ID (base size is 96x96px)
// Items not listed default to scale: 1
export const itemScales: Record<string, number> = {
  'tengo-0V01tS.tif.png': 1.5,
  'tengo-1fP4Md.tif.png': 1.5,
  'tengo-36tfs0.tif.png': 0.5,
  'tengo-4vQGf9.tif.png': 1.5,
  'tengo-5uFiDX.tif.png': 0.5,
  'tengo-6kHVsY.tif.png': 0.35,
  'tengo-9MzoeH.tif.png': 0.5,
  'tengo-ApLprc.tif.png': 0.8,
  'tengo-bCvu91.tif.png': 0.8,
  'tengo-bk6Ghz.tif.png': 1.5,
  'tengo-cIJnUT.tif.png': 1,
  'tengo-CvwfUr.tif.png': 0.25,
  'tengo-g2yC4l.tif.png': 0.8,
  'tengo-gILToT.tif.png': 1.2,
  'tengo-H3BLka.tif.png': 1.5,
  'tengo-I7zIPn.tif.png': 0.5,
  'tengo-n2yIAs.tif.png': 0.7,
  'tengo-pD8NN3.tif.png': 0.5,
  'tengo-PNYrfe.tif.png': 0.7,
  'tengo-Rc2RSq.tif.png': 1.5,
  'tengo-SvtdTy.tif.png': 0.5,
  'tengo-tEpO4k.tif.png': 1.5,
  'tengo-vx9j9t.tif.png': 0.8,
  'tengo-W1hKj1.tif.png': 1.5,
  'tengo-wFcveA.tif.png': 0.5,
  'tengo-ysrcQG.tif.png': 1.5,
  'tengo-ZrSCpn.tif.png': 0.6,
  'traer-0vZEw6.png': 0.6,
  'traer-8G4TOa.tif.png': 0.5,
  'traer-8zhQe4.tif.png': 2,
  'traer-cPBhFT.tif.png': 1.2,
  'traer-dGnzxV.tif.png': 0.5,
  'traer-dhTmlC.tif.png': 0.5,
  'traer-f3bSSV.tif.png': 0.5,
  'traer-gEavmk.tif.png': 0.6,
  'traer-GORmjg.tif.png': 0.6,
  'traer-GzcmVC.tif.png': 1,
  'traer-h7h2aj.tif.png': 1,
  'traer-HcJL29.tif.png': 0.5,
  'traer-HYtkpS.tif.png': 1,
  'traer-I3FRBU.tif.png': 0.7,
  'traer-j2zyAi.tif.png': 0.5,
  'traer-jIBo1d.tif.png': 0.5,
  'traer-jLnp7D.tif.png': 1,
  'traer-KGcAha.tif.png': 1.2,
  'traer-kOmKmw.tif.png': 0.5,
  'traer-lI5KrW.tif.png': 1.9,
  'traer-lKuuCI.tif.png': 0.5,
  'traer-LR9Fgp.tif.png': 1.5,
  'traer-mgwzxq.tif.png': 0.5,
  'traer-NOJuja.tif.png': 1.9,
  'traer-NYSWPi.tif.png': 0.5,
  'traer-NZO9O6.tif.png': 0.7,
  'traer-O8EqNL.tif.png': 0.7,
  'traer-oaIqye.tif.png': 0.6,
  'traer-q2hPIZ.tif.png': 0.6,
  'traer-RK2bsD.tif.png': .7,
  'traer-RStLEK.tif.png': 0.5,
  'traer-S4G8al.tif.png': 0.5,
  'traer-t7XFr6.tif.png': 0.5,
  'traer-tjIhY6.tif.png': 0.7,
  'traer-tMe3s9.tif.png': 0.5,
  'traer-to4Q3B.tif.png': 1.9,
  'traer-xMKFly.tif.png': 1,
  'traer-xOpVS3.tif.png': 1,
  'traer-ZnFcTU.tif.png': 0.5,
  'traer-zuTIYj.tif.png': 0.7,
  // Add your custom scales here as needed

};

export const DEFAULT_SCALE = 1;
export const BASE_ITEM_SIZE = 96; // px
export const SIDEBAR_PREVIEW_SIZE = 96; // px - matches sidebar thumbnail size (w-24 h-24)

export function getItemSize(itemId: string): number {
  const scale = itemScales[itemId] ?? DEFAULT_SCALE;
  return BASE_ITEM_SIZE * scale;
}

