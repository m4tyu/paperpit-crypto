// Reusable DOM components: the avatar remains a separate account control.
(function(root){
function mark(){const img=document.createElement('img');img.src='/brand/paperpit-icon.svg';img.alt='PaperPit';img.width=48;img.height=48;img.className='brand-mark';return img}
function logo(){const node=document.createElement('span');node.className='brand-logo';node.setAttribute('role','img');node.setAttribute('aria-label','PaperPit');const icon=mark();icon.alt='';const text=document.createElement('span'),name=document.createElement('b'),pit=document.createElement('span'),tag=document.createElement('small');name.append(document.createTextNode('Paper'));pit.className='brand-pit';pit.textContent='Pit';name.append(pit);tag.textContent='Trading Academy';text.append(name,tag);node.append(icon,text);return node}
function footer(){const host=document.querySelector('footer');if(!host)return;host.replaceChildren(logo());const caption=document.createElement('small');caption.textContent=BantayCopy.v3.homeCaption;const version=document.createElement('small');version.className='brand-version';version.textContent='v0.4.1';host.append(caption,version);const sidebar=document.querySelector('.sidebar>.logo');if(sidebar)sidebar.replaceChildren(logo())}
root.PaperPitBrand={mark,logo,footer};
})(globalThis);
