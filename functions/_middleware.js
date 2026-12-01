// www ve http adreslerini tek adrese (https://kuryetex.com.tr) kalıcı yönlendir
export async function onRequest(ctx){
  const u=new URL(ctx.request.url);
  if(u.hostname==="www.kuryetex.com.tr"){
    u.hostname="kuryetex.com.tr";u.protocol="https:";
    return Response.redirect(u.toString(),301);
  }
  return ctx.next();
}
