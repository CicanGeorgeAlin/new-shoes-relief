const menuButton=document.querySelector(".menu-toggle");const nav=document.querySelector("#main-nav");if(menuButton&&nav){menuButton.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(open));});nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("open");menuButton.setAttribute("aria-expanded","false");}));}const year=document.querySelector("#year");if(year)year.textContent=String(new Date().getFullYear());
const finderButtons=document.querySelectorAll(".finder-option");
const finderResult=document.querySelector("#finder-result");
const finderContent={
 heel:{label:"BACK OF HEEL",title:"Check heel movement and the shoe's back edge",body:"Notice whether your heel lifts as you walk, whether the heel counter feels stiff, or whether the shoe is the wrong size or shape. A different fit may be more helpful than adding cushioning.",link:"guides/how-to-stop-shoes-rubbing-heels.html",text:"Read the heel-rubbing guide →"},
 toe:{label:"TOES",title:"Check toe-room, seams and pressure",body:"Make sure your toes have enough room when standing and walking. Tight or pointed footwear can create pressure; cushioning should never make an already tight shoe feel tighter.",link:"guides/why-new-shoes-rub-heels.html",text:"Read the footwear fit guide →"},
 side:{label:"SIDES OF THE FOOT",title:"Look for pressure from the shoe's width or seams",body:"Check whether the shoe is too narrow, whether an internal seam is pressing on one spot, or whether your foot moves inside the shoe. A different width or shape may be the better solution.",link:"guides/heel-slip-and-shoe-fit.html",text:"Read the shoe-fit guide →"}
};
finderButtons.forEach(button=>button.addEventListener("click",()=>{
 const item=finderContent[button.dataset.area];if(!item||!finderResult)return;
 finderButtons.forEach(other=>other.setAttribute("aria-pressed",String(other===button)));
 finderResult.innerHTML='<p class="eyebrow">'+item.label+'</p><h3>'+item.title+'</h3><p>'+item.body+'</p><a href="'+item.link+'">'+item.text+'</a>';
}));
