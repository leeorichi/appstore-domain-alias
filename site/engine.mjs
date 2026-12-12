export class LaneGame {
  constructor(random=Math.random){this.random=random;this.duration=60;this.width=360;this.height=400;this.reset();}
  reset(){this.state='ready';this.lane=1;this.x=180;this.y=340;this.elapsed=0;this.coins=0;this.lives=3;this.objects=[];this.spawnIn=.75;this.invincible=0;this.won=false;}
  get score(){return this.coins*10+Math.floor(this.elapsed);}
  get remaining(){return Math.max(0,Math.ceil(this.duration-this.elapsed));}
  start(){this.reset();this.state='running';}
  pause(){if(this.state==='running')this.state='paused';}
  resume(){if(this.state==='paused')this.state='running';}
  move(direction){if(this.state==='running')this.lane=Math.max(0,Math.min(2,this.lane+direction));}
  setLane(lane){if(this.state==='running')this.lane=Math.max(0,Math.min(2,Math.floor(lane)));}
  tick(dt){
    if(this.state!=='running'||!Number.isFinite(dt)||dt<=0)return;
    dt=Math.min(dt,.05);this.elapsed=Math.min(this.duration,this.elapsed+dt);this.invincible=Math.max(0,this.invincible-dt);
    this.x+=(60+this.lane*120-this.x)*(1-Math.exp(-16*dt));
    this.spawnIn-=dt;
    if(this.spawnIn<=0){const lane=Math.floor(this.random()*3);this.objects.push({kind:'block',lane,x:60+lane*120,y:-24});const coinLane=(lane+1+Math.floor(this.random()*2))%3;this.objects.push({kind:'coin',lane:coinLane,x:60+coinLane*120,y:-70});this.spawnIn=.9-.32*(this.elapsed/this.duration);}
    const speed=140+100*(this.elapsed/this.duration);
    for(const object of this.objects){
      object.y+=speed*dt;
      if(!object.dead&&Math.abs(object.x-this.x)<25&&Math.abs(object.y-this.y)<24){
        if(object.kind==='coin'){this.coins++;object.dead=true;}
        else if(this.invincible<=0){this.lives--;this.invincible=1.2;object.dead=true;if(this.lives<=0){this.state='over';this.won=false;}}
      }
    }
    this.objects=this.objects.filter(object=>!object.dead&&object.y<this.height+50);
    if(this.state==='running'&&this.elapsed>=this.duration){this.state='over';this.won=true;}
  }
}
