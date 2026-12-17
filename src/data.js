export const towers=[{id:'A',name:'Iftiin Tower',floors:36,base:2400000,photo:'crest'},{id:'B',name:'Hilaac Tower',floors:40,base:2900000,photo:'meridian'},{id:'C',name:'Hodan Tower',floors:28,base:2100000,photo:'grove'}];
export const photos={skyline:33687811,crest:36721934,meridian:36345357,grove:11232921,living:7534563,kitchen:6265837,bedroom:18470980,terrace:13012226};
export const rooms=[{id:'living',name:'Living room',pano:'cayley_interior'},{id:'kitchen',name:'Kitchen / lounge',pano:'kiara_interior'},{id:'bedroom',name:'Bedroom reference',pano:'hotel_room'},{id:'terrace',name:'Terrace reference',pano:'hotel_rooftop_balcony'}];
export const units=towers.flatMap(t=>Array.from({length:t.floors},(_,i)=>i+1).flatMap(f=>[1,2,3].map((beds,j)=>({id:`${t.id}-${String(f).padStart(2,'0')}${j+1}`,tower:t.id,floor:f,beds,area:[805,1360,2180][j]+f*3,price:t.base+[0,1400000,3350000][j]+(f-1)*47000,status:(f+j*3+t.id.charCodeAt(0))%17===0?'Sold':(f+j+t.id.charCodeAt(0))%7===0?'Reserved':'Available'}))));
export const photoURL=key=>`https://images.pexels.com/photos/${photos[key]}/pexels-photo-${photos[key]}.jpeg?auto=compress&cs=tinysrgb&w=2000`;
export const photoSource=key=>`https://www.pexels.com/photo/${photos[key]}/`;
export const money=n=>'AED '+n.toLocaleString('en-US');
