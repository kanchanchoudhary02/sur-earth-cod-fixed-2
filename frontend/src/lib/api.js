const API=import.meta.env.VITE_API_URL||'/api'
export function getToken(){return localStorage.getItem('se-token')}
export async function api(path,options={}){const headers={'Content-Type':'application/json',...(options.headers||{})};const token=getToken();if(token)headers.Authorization=`Bearer ${token}`;const r=await fetch(`${API}${path}`,{...options,headers});const data=await r.json().catch(()=>({}));if(!r.ok)throw new Error(data.message||'Something went wrong');return data}
