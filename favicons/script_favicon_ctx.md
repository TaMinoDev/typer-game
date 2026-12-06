# JScripts for the Canvas API to create the favicons
- `favicon_de.png`
```js
let parts = canvas.height/3;
let point = [0,0];
let colors = ['black','red','gold'];
for (let i = 0; i < 3; i++) {
    console.log(colors[i]);
    ctx.beginPath();
        ctx.rect(0,point[1],canvas.width,canvas.height);
        ctx.fillStyle = colors[i];
    ctx.fill();
    point = [0,Math.ceil(point[1]+parts)];
}
ctx.textBaseline = 'middle';
ctx.textAlign = 'center';
ctx.fillStyle = 'black';
ctx.font = 'bold 145px monospace';
ctx.fillText('t_',canvas.width/2,canvas.height/2);
ctx.strokeStyle = 'white';
ctx.lineWidth = 5
ctx.strokeText('t_',canvas.width/2,canvas.height/2);
```

- `favicon_fr.png`
```js
let parts = canvas.width/3;
let point = [0,0];
let colors = ['darkblue','white','red'];
for (let i = 0; i < 3; i++) {
    console.log(colors[i]);
    ctx.beginPath();
        ctx.rect(point[0],0,canvas.width,canvas.height);
        ctx.fillStyle = colors[i];
    ctx.fill();
    point = [Math.ceil(point[0]+parts),0];
}
ctx.textBaseline = 'middle';
ctx.textAlign = 'center';
ctx.fillStyle = 'white';
ctx.font = 'bold 145px monospace';
ctx.fillText('t_',canvas.width/2,canvas.height/2);
ctx.strokeStyle = 'black';
ctx.lineWidth = 5
ctx.strokeText('t_',canvas.width/2,canvas.height/2);
```

- `favicon_en.png`
```js
ctx.fillStyle = 'darkblue';
ctx.fillRect(0,0,canvas.width,canvas.height);

ctx.strokeStyle = 'white';
ctx.lineWidth = 50;

ctx.beginPath();
    ctx.moveTo(0,0);
    ctx.lineTo(canvas.width,canvas.height);

    ctx.moveTo(canvas.width,0);
    ctx.lineTo(0,canvas.height);
ctx.stroke();

ctx.strokeStyle = 'red';
ctx.lineWidth = 20;

ctx.beginPath();
    ctx.moveTo(0,0);
    ctx.lineTo(canvas.width,canvas.height);

    ctx.moveTo(canvas.width,0);
    ctx.lineTo(0,canvas.height);
ctx.stroke();

ctx.strokeStyle = 'white';
ctx.lineWidth = 50;

ctx.beginPath();
    ctx.moveTo(canvas.width/2,0);
    ctx.lineTo(canvas.width/2,canvas.height);

    ctx.moveTo(0,canvas.height/2);
    ctx.lineTo(canvas.width,canvas.height/2);
ctx.stroke();

ctx.strokeStyle = 'red';
ctx.lineWidth = 20;

ctx.beginPath();
    ctx.moveTo(0,canvas.height/2);
    ctx.lineTo(canvas.width,canvas.height/2);

    ctx.moveTo(canvas.width/2,0);
    ctx.lineTo(canvas.width/2,canvas.height);
ctx.stroke();


ctx.textBaseline = 'middle';
ctx.textAlign = 'center';

ctx.fillStyle = 'white';
ctx.font = 'bold 145px monospace';
ctx.fillText('t_',canvas.width/2,canvas.height/2);

ctx.strokeStyle = 'black';
ctx.lineWidth = 5
ctx.strokeText('t_',canvas.width/2,canvas.height/2);
```

- `favicon.png`
```
ctx.fillStyle = 'black';
ctx.fillRect(0,0,canvas.width,canvas.height);

ctx.textBaseline = 'middle';
ctx.textAlign = 'center';

ctx.fillStyle = 'black';
ctx.font = 'bold 145px monospace';
ctx.fillText('t_',canvas.width/2,canvas.height/2);

ctx.strokeStyle = 'white';
ctx.lineWidth = 5
ctx.strokeText('t_',canvas.width/2,canvas.height/2);
```
