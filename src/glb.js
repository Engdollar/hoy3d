// Validate GLB v2 before handing untrusted local bytes to a renderer.
export function validateGlb(bytes){
 const view=new DataView(bytes);if(view.byteLength<20||view.getUint32(0,true)!==0x46546c67||view.getUint32(4,true)!==2||view.getUint32(8,true)!==view.byteLength)throw Error('Invalid GLB v2 header');
 const n=view.getUint32(12,true);if(n<2||n%4||20+n>view.byteLength||view.getUint32(16,true)!==0x4e4f534a)throw Error('Invalid GLB JSON chunk');
 const json=JSON.parse(new TextDecoder().decode(new Uint8Array(bytes,20,n)));if(json.asset?.version!=='2.0')throw Error('Unsupported GLB asset version');
 for(const item of [...(json.buffers||[]),...(json.images||[])])if(item.uri&&!item.uri.startsWith('data:'))throw Error('GLB must embed all resources');
 for(const extension of json.extensionsRequired||[])if(['KHR_draco_mesh_compression','KHR_texture_basisu','EXT_meshopt_compression'].includes(extension))throw Error('Compressed GLB requires unsupported decoders');
 return json;
}
