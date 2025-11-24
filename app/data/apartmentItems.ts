export interface ApartmentItem {
  id: string;
  imagePath: string;
  source: 'tengo' | 'traer';
}

// Generate items from tengo folder
const tengoFiles = [
  '0V01tS.tif.png',
  '1fP4Md.tif.png',
  '36tfs0.tif.png',
  '4vQGf9.tif.png',
  '5uFiDX.tif.png',
  '6kHVsY.tif.png',
  '9MzoeH.tif.png',
  'ApLprc.tif.png',
  'bCvu91.tif.png',
  'bk6Ghz.tif.png',
  'cIJnUT.tif.png',
  'CvwfUr.tif.png',
  'g2yC4l.tif.png',
  'gILToT.tif.png',
  'H3BLka.tif.png',
  'I7zIPn.tif.png',
  'n2yIAs.tif.png',
  'pD8NN3.tif.png',
  'PNYrfe.tif.png',
  'Rc2RSq.tif.png',
  'SvtdTy.tif.png',
  'tEpO4k.tif.png',
  'vx9j9t.tif.png',
  'W1hKj1.tif.png',
  'wFcveA.tif.png',
  'ysrcQG.tif.png',
  'ZrSCpn.tif.png',
];

// Generate items from traer folder
const traerFiles = [
  '0vZEw6.png',
  '8G4TOa.tif.png',
  '8zhQe4.tif.png',
  'cPBhFT.tif.png',
  'dGnzxV.tif.png',
  'dhTmlC.tif.png',
  'f3bSSV.tif.png',
  'gEavmk.tif.png',
  'GORmjg.tif.png',
  'GzcmVC.tif.png',
  'h7h2aj.tif.png',
  'HcJL29.tif.png',
  'HYtkpS.tif.png',
  'I3FRBU.tif.png',
  'j2zyAi.tif.png',
  'jIBo1d.tif.png',
  'jLnp7D.tif.png',
  'KGcAha.tif.png',
  'kOmKmw.tif.png',
  'lI5KrW.tif.png',
  'lKuuCI.tif.png',
  'LR9Fgp.tif.png',
  'mgwzxq.tif.png',
  'NOJuja.tif.png',
  'NYSWPi.tif.png',
  'NZO9O6.tif.png',
  'O8EqNL.tif.png',
  'oaIqye.tif.png',
  'q2hPIZ.tif.png',
  'RK2bsD.tif.png',
  'RStLEK.tif.png',
  'S4G8al.tif.png',
  't7XFr6.tif.png',
  'tjIhY6.tif.png',
  'tMe3s9.tif.png',
  'to4Q3B.tif.png',
  'xMKFly.tif.png',
  'xOpVS3.tif.png',
  'ZnFcTU.tif.png',
  'zuTIYj.tif.png',
];

export const tengoItems: ApartmentItem[] = tengoFiles.map((filename) => ({
  id: `tengo-${filename}`,
  imagePath: `/images/tengo/${filename}`,
  source: 'tengo',
}));

export const traerItems: ApartmentItem[] = traerFiles.map((filename) => ({
  id: `traer-${filename}`,
  imagePath: `/images/traer/${filename}`,
  source: 'traer',
}));

