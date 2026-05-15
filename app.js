const medals = [

{
name:"Thôn 1",
gold:5,
silver:2,
bronze:1
},

{
name:"Thôn 2",
gold:3,
silver:4,
bronze:2
},

{
name:"Thôn 3",
gold:2,
silver:1,
bronze:5
}

];

const body =
document.getElementById("medal-body");

const top5 =
document.getElementById("top5-list");

medals.sort((a,b)=>b.gold-a.gold);

medals.forEach((m,index)=>{

const total =
m.gold+m.silver+m.bronze;

body.innerHTML += `

<tr>

<td>${index+1}</td>

<td>${m.name}</td>

<td>${m.gold}</td>

<td>${m.silver}</td>

<td>${m.bronze}</td>

<td>${total}</td>

</tr>

`;

top5.innerHTML += `

<div class="top-item">

<div>
#${index+1} ${m.name}
</div>

<div>
🥇 ${m.gold}
</div>

</div>

`;

});

const ctx =
document.getElementById('medalChart');

new Chart(ctx, {

type:'bar',

data:{

labels:medals.map(m=>m.name),

datasets:[{

label:'HCV',

data:medals.map(m=>m.gold)

}]

}

});

const targetDate =
new Date("May 27, 2026 07:00:00").getTime();

setInterval(()=>{

const now = new Date().getTime();

const distance =
targetDate-now;

const days =
Math.floor(distance/(1000*60*60*24));

const hours =
Math.floor((distance%(1000*60*60*24))/(1000*60*60));

const minutes =
Math.floor((distance%(1000*60*60))/(1000*60));

const seconds =
Math.floor((distance%(1000*60))/1000);

document.getElementById("countdown")
.innerHTML =

`⏳ ${days} ngày ${hours} giờ ${minutes} phút ${seconds} giây`;

},1000);

confetti({
particleCount:300,
spread:180
});

const slides = [

"https://images.unsplash.com/photo-1547347298-4074fc3086f0",

"https://images.unsplash.com/photo-1517649763962-0c623066013b",

"https://images.unsplash.com/photo-1521412644187-c49fa049e84d"

];

let current = 0;

setInterval(()=>{

current++;

if(current >= slides.length){
current = 0;
}

document.getElementById("slide").src =
slides[current];

},4000);