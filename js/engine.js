
if (typeof Triggers === "undefined") {
  Triggers = [];
}
Triggers = [];
if (typeof Ensemble === "undefined") {
  Ensemble = [];
}
Ensemble = [];
if (typeof Ensemble2 === "undefined") {
  Ensemble2 = [];
}
Ensemble2 = [];




var StageWidth=1920,StageHeight=1080;
var Scene;
Elements = new Array();
var Scaling="FitTop";
var StageScale=1;


if(Scaling=="FitTop" || Scaling=="Fit"){
	StageScale=Math.min(window.innerWidth/StageWidth, window.innerHeight/StageHeight);
}

if(Scaling=="FitCenter"){
	StageScale=Math.min(window.innerWidth/StageWidth, window.innerHeight/StageHeight);
	let stage = document.getElementById("stage");

	stage.style.position = "absolute";
	stage.style.top = "50%";
	stage.style.transform = "translateY(-50%)";
	//stage.style="top:50%; transform:translateY(-50%);";
}

if(Scaling=="Width"){
	StageScale=window.innerWidth/StageWidth;
}

if (Scaling == "WidthVerticalScroll") {

    StageScale = window.innerWidth / StageWidth;

    document.documentElement.style.overflowY = "auto";   // eller "scroll"
    document.documentElement.style.overflowX = "hidden";
}

if(Scaling=="Height"){
	StageScale=window.innerHeight/StageHeight;
}

if(Scaling=="None"){
	StageScale=1;
}

var Overflow="hidden";
var SCORMTracking=false;
var FollowSL=false;
var AllActorsLoaded=0;
var SceneProps=Object.assign;
var ActorProps=Object.assign;

// Gem original
/*const __ActorPropsOriginal = ActorProps;



function resolveAsset(value) {

    if (!value) return value;

    // Web URL → lad være
    if (value.startsWith("http://") || value.startsWith("https://")) {
        return value;
    }

    // Hvis vi er i editor og har Project
    if (window.Project && Project.assets && Project.assets[value]) {
        return Project.assets[value].url;
    }

    // Ellers returner original
    return value;
}*/

var MouseX;
var MouseY;
var MousePressure;



/* ================================
   SCORM BASIC FUNCTIONS
   ================================ */

function SCORM_init() {
  this.scorm = pipwerks.SCORM;
  this.scorm.version = "1.2";
  const success = this.scorm.init();
  console.log("SCORM init:", success);
  return success;
}

function SCORM_save() {
  pipwerks.SCORM.save();
  console.log("SCORM data saved.");
}

function SCORM_exit() {
  pipwerks.SCORM.quit();
  console.log("SCORM session ended.");
}

/* ================================
   STATUS & LOCATION
   ================================ */

function SetStatus(status) {
  // status: "passed", "completed", "failed", "incomplete", "browsed", "not attempted"
  pipwerks.SCORM.set("cmi.core.lesson_status", status);
  SCORM_save();
}

function GetStatus() {
  return pipwerks.SCORM.get("cmi.core.lesson_status");
}

function SetLocation(location) {
  // fx scenenavn eller side-id
  pipwerks.SCORM.set("cmi.core.lesson_location", String(location));
  SCORM_save();
}

function GetLocation() {
  return pipwerks.SCORM.get("cmi.core.lesson_location");
}

/* ================================
   SCORE HANDLING
   ================================ */

function SetScore(score, min = 0, max = 100) {
  pipwerks.SCORM.set("cmi.core.score.raw", score);
  pipwerks.SCORM.set("cmi.core.score.min", min);
  pipwerks.SCORM.set("cmi.core.score.max", max);
  SCORM_save();
}

function GetScore() {
  return pipwerks.SCORM.get("cmi.core.score.raw");
}

/* ================================
   OBJECTIVES
   ================================ */

function SetObjective(index, id) {
  pipwerks.SCORM.set(`cmi.objectives.${index}.id`, String(id));
}

function SetObjectiveStatus(index, status) {
  // status: "passed", "completed", "failed", "incomplete", "browsed", "not attempted"
  pipwerks.SCORM.set(`cmi.objectives.${index}.status`, String(status));
  SCORM_save();
}

function GetObjectiveStatus(index) {
  return pipwerks.SCORM.get(`cmi.objectives.${index}.status`);
}

/* ================================
   COURSE COMPLETION
   ================================ */

function CompleteCourse() {
  pipwerks.SCORM.set("cmi.core.lesson_status", "completed");
  SCORM_save();
}

/* ================================
   COMMENTS (for custom data)
   ================================ */

function WriteComment(str) {
  pipwerks.SCORM.set("cmi.comments", String(str));
  SCORM_save();
}

function ReadComment() {
  return pipwerks.SCORM.get("cmi.comments");
}






//mouse/pointer Functions
function MousePosition(event){
PointerPosition(event);
}

function TouchPosition(event){
PointerPosition(event);
}

function TouchStart(event){
PointerStart(event)
}

function PointerPosition(event){
    var x = event.pageX;
    var y = event.pageY;
    MousePressure = event.pressure || 0.5; // fallback hvis pressure ikke er tilgængelig

    MouseX = (x / StageScale) - ((window.innerWidth - (StageWidth * StageScale)) / 2) / StageScale;
    MouseY = y / StageScale;
    
    if(Scaling=="FitCenter"){
    MouseY = (y / StageScale) - ((window.innerHeight - (StageHeight * StageScale)) / 2) / StageScale;
    }
    if(Scaling=="None"){
      MouseX= x;
      MouseY = y;
    }
}

function PointerStart(event){
    var x = event.pageX;
    var y = event.pageY;
    MousePressure = event.pressure || 0.5;

    MouseX = (x / StageScale) - ((window.innerWidth - (StageWidth * StageScale)) / 2) / StageScale;
    MouseY = y / StageScale;
    
    if(Scaling=="FitCenter"){
    MouseY = (y / StageScale) - ((window.innerHeight - (StageHeight * StageScale)) / 2) / StageScale;
    }
    if(Scaling=="None"){
    MouseY = y;
    }
}


function elementId(Id) {
   return document.getElementById(Id);
}


function OnResize(){
	var Div1=document.getElementById("stage");
	if(Scaling=="FitTop" || Scaling=="FitCenter"){
	StageScale=Math.min(window.innerWidth/StageWidth, window.innerHeight/StageHeight);
	Div1.style.width=StageWidth*StageScale+"px";
	Div1.style.height=StageHeight*StageScale+"px";
	}
	if(Scaling=="FitCenter"){
		
	Div1.style.top = "50%";
	Div1.style.transform = "translateY(-50%)";
	}

	if(Scaling=="Width" || Scaling=="WidthVerticalScroll"){
	StageScale=(window.innerWidth)/StageWidth;
	Div1.style.width=StageWidth*StageScale+"px";
	Div1.style.height=StageHeight*StageScale+"px";
	}
	
	if(Scaling=="WidthVerticalScroll"){
	document.documentElement.style.overflowY = "auto";   // eller "scroll"
    document.documentElement.style.overflowX = "hidden";
	}
	
	if(Scaling=="Height"){
	StageScale=(window.innerHeight)/StageHeight;
	Div1.style.width=StageWidth*StageScale+"px";
	Div1.style.height=StageHeight*StageScale+"px";
	}

	if(Scaling=="None"){
	StageScale=1;
	Div1.style.width=StageWidth*StageScale+"px";
	Div1.style.height=StageHeight*StageScale+"px";
	}

}

function NewElement(ID,Type,Opacity,X,Y,Width,Height,Angle,SkewX,SkewY,Text,Fontsize,Source,Click,Shape,Color, Parent,Draggable,DropFunction, Z, Overflow,RotateX,RotateY,RotateZ, TranslateX, TranslateY, TranslateZ, MouseDown, MouseUp, BackgroundImage, Style, Mask){
	var S = new Object();
    S.X = X;
    S.Y = Y;
    S.Width = Width;
    S.Height = Height;
    S.Angle = 0;
    S.Opacity = 100;
    S.SkewX = SkewX;
    S.SkewY = SkewY;
    S.Text = (typeof Text === "string") ? Text : "";
	S.FontSize = 16;
    S.Type = Type;
    S.ID = ID;
	S.Source = Source;
	S.Click = Click;
	S.Shape = Shape;
	S.Color = Color;
	S.Parent = Parent;
	S.Draggable = Draggable;
	S.DropFunction = DropFunction;
	S.dragging = false;
	S.Z = Z;
	S.Overflow = Overflow;
	S.Controls=false;
	S.RotateX=RotateX;
	S.RotateY=RotateY;
	S.RotateZ=RotateZ;
	S.TranslateX=TranslateX;
	S.TranslateY=TranslateY;
	S.TranslateZ=TranslateZ;
	S.MouseDown=MouseDown;
	S.MouseUp=MouseUp;
	S.BackgroundImage=BackgroundImage;
	S.Timeline=gsap.timeline({paused:true});
	S.TextColor=undefined;
	S.Style=Style;
	S.Loaded=false;
	S.Class=undefined;
	S.Scale=1;
  S.TransformOriginX=0;
  S.TransformOriginY=0;
	S.ShowOrigin=false;
	S.InputType=undefined;
	S.Mask=Mask;
	S.MouseIsDown=undefined;
	S.ClickThrough=false;
  S.MouseX=0;
  S.MouseY=0;
  S.ParentX=0;
  S.ParentY=0;
  S.GlobalX=0;
  S.GlobalY=0;
  S.GlobalAngle=0;
  S.ImageMode="Stretch";
  S.OutlineWidth=0;
  S.OutlineColor=undefined;
  S.OutlineStyle=undefined;
  S.Corners=undefined;
    return S;
	
}

var Scenes=new Array();
var SceneNumber=0;
var CurrentScene=0;
var thisScene="stage"

function Scene(id,Type,Opacity,X,Y,Width,Height,Angle,SkewX,SkewY,Text,Fontsize,Source,Click,Shape,Color, Parent,Draggable,DropFunction, Z, Overflow, RotateX, RotateY, RotateZ,TranslateX,TranslateY,TranslateZ,MouseDown,MouseUp, BackgroundImage,TextColor,Style,Scale,ClickThrough,TransformOriginX,TransformOriginY){
	
	var hash = id;
	var name = window[hash];
	//var name = eval("Scene"+n);
	//console.log(""+window[hash]);
	window[hash] = NewElement(id,"DIV",100,0,0,StageWidth,StageHeight,0,0,0,null,null,null,null,null,null, "stage",false,0, 0, "visible",0,0,0,0,0,0,null,null,null,null,null,1,false,0,0);
	Scenes.push(window[hash]);
	//console.log(Scenes.length);
	thisScene=id;
}


function SceneTransition(Transition,Duration,direction,ThisScene,Next){
	var thisScene=ThisScene;
	var next=Next
	
  //console.log("transition triggered")
  if(Transition=="Slide"&&direction=="Left"){
	gsap.to(thisScene, {duration: Duration, X: -StageWidth,ease:"power2.inOut"});
	gsap.set(thisScene, {Opacity:0, delay:Duration});
	gsap.fromTo(Scenes[next], {X:StageWidth,Opacity:100},{duration: Duration, X: 0,ease:"power2.inOut"});
  }
    if(Transition=="Slide"&&direction=="Right"){
	gsap.to(thisScene, {duration: Duration, X: StageWidth});
	gsap.set(thisScene, {Opacity:0, delay:Duration});
	gsap.fromTo(Scenes[next], {X:-StageWidth,Opacity:100},{duration: Duration, X: 0});
  }
  if(Transition=="Slide"&&direction=="Up"){
	gsap.to(thisScene, {duration: Duration, Y: -StageHeight,ease:"power2.inOut"});
	gsap.set(thisScene, {Opacity:0, delay:Duration});
	gsap.fromTo(Scenes[next], {Y:StageHeight,Opacity:100},{duration: Duration, Y: 0,ease:"power2.inOut"});
  }
  if(Transition=="Slide"&&direction=="Down"){
	gsap.to(thisScene, {duration: Duration, Y: StageHeight,ease:"power2.inOut"});
	gsap.set(thisScene, {Opacity:0, delay:Duration});
	gsap.fromTo(Scenes[next], {Y:-StageHeight,Opacity:100},{duration: Duration, Y: 0,ease:"power2.inOut"});
  }
  
  if(Transition=="Fade"){
	gsap.to(thisScene, {duration: Duration, Opacity: 0});
	gsap.fromTo(Scenes[next], {Opacity:0},{duration: Duration, Opacity: 100});
  }
}


function NextScene(Transition,Duration,Direction){
	var ThisScene=Scenes[CurrentScene];
	var Next=Scenes.indexOf(ThisScene)+1;
	var direction=Direction
	//gsap.to(ThisScene, {duration: 0.1, Opacity: 0});
	//gsap.to(Scenes[Next], {duration: 0.1, Opacity: 100});
	SceneTransition(Transition,Duration,direction,ThisScene,Next);
	CurrentScene++;
	SceneStart();
	SceneStartTrigger()
	GetScene().Timeline.restart()
	
}

function PrevScene(Transition,Duration,Direction){
	var ThisScene=Scenes[CurrentScene];
	var Next=Scenes.indexOf(ThisScene)-1;
	var direction=Direction
	//gsap.to(ThisScene, {duration: 0.1, Opacity: 0});
	//ThisScene.Opacity=0;
	//gsap.to(Scenes[Next], {duration: 0.1, Opacity: 100});
	//Scenes[Next].Opacity=100;
	SceneTransition(Transition,Duration,direction,ThisScene,Next);
	CurrentScene--;
	SceneStart();
	SceneStartTrigger()
	GetScene().Timeline.restart()
}

function GotoScene(Transition,Duration,Direction,n){
	var ThisScene=Scenes[CurrentScene];
	var direction=Direction
	var hash=n;
	var Next=n;
	//gsap.to(ThisScene, {duration: 0.1, Opacity: 0});
	//gsap.to(Next, {duration: 0.1, Opacity: 100});
	SceneTransition(Transition,Duration,direction,ThisScene,Scenes.indexOf(Next));
	CurrentScene=Scenes.indexOf(Next);
	SceneStart();
	SceneStartTrigger()
	GetScene().Timeline.restart()
}

function GetScene(){
	return Scenes[CurrentScene];
}

var thisActor=undefined;

function Actor(e,Type,Opacity,X,Y,Width,Height,Angle,SkewX,SkewY,Text,Fontsize,Source,Click,Shape,Color, Parent,Draggable,DropFunction, Z, Overflow,RotateX, RotateY, RotateZ, TranslateX,TranslateY,TranslateZ,MouseDown,MouseUp,BackgroundImage,TextColor,Style,Loaded, Class,Scale,TransformOriginX,TransformOriginY,ShowOrigin,InputType, Mask,MouseX,MouseY,ImageMode,OutlineWidth,OutlineColor,OutlineStyle,Corners){
	var hash = e;
	var name = window[hash];
	//alert(thisScene);
	window[hash] = NewElement(e,Type,100,0,0,200,200,0,0,0,"",16,null,null,null,null, thisScene,false,0, 0, "visible",0,0,0,0,0,0,null,null,null,null,null,false,null,1,0,0,false,null,null,0,0,"Stretch",null,null,null,null);
	Elements.push(window[hash]);
	thisActor=window[hash]
	//console.log(thisActor.Text)
	
}



function TextBoxSet(e,txt,Parent){
e.Text=txt;
var x=elementId(e.ID);
x.innerHTML = e.Text;

}

function SetText(e,txt){
e.Text=txt;
var x=elementId(e.ID);
x.innerHTML = e.Text;

}

function ReplaceText(e, find, replace){
  if (!e || !e.Text || !find) return;

  e.Text = e.Text.split(find).join(replace);

  //var x = elementId(e.ID);
  //if (x) x.innerHTML = e.Text;
  SetText(e,e.Text)
}

function Play(video){
	elementId(video.ID).play();
}

function Pause(video){
	elementId(video.ID).pause();
}

function Stop(video){
	media=elementId(video.ID);
	media.pause();
	media.currentTime = 0;
}
function GetDuration(video){
	return elementId(video.ID).duration;
}
function GetCurrentTime(video){
	return elementId(video.ID).currentTime;
}
function SetCurrentTime(video, number){
	elementId(video.ID).currentTime=number;
}

function SetVolume(video, number){
	elementId(video.ID).volume=number;
}

function GetVolume(video){
	return elementId(video.ID).volume;
}

/*
function SetSource(e,newSrc){
	e.Source=newSrc;
	elementId(e.ID).setAttribute("src", newSrc);
	if(e.Type=="div"){
		elementId(e.ID).style.backgroundImage="url("+newSrc+")";
				elementId(e.ID).style.backgroundRepeat="no-repeat";
				elementId(e.ID).style.backgroundSize="100% 100%";

	}
}*/

function SetSource(e, newSrc) {
    const x = elementId(e.ID);
    e.Source = newSrc;
    e.Loaded = false;

    if (!newSrc) {
        e.Loaded = true;
        return;
    }

    // ---- IMG ---- //
    if (e.Type === "img") {
        x.onload = () => { e.Loaded = true; };
        x.onerror = () => { e.Loaded = true; };
        x.src = newSrc;
    }

    // ---- DIV ---- //
    else if (e.Type === "div") {
        const pre = new Image();
        pre.onload = () => { e.Loaded = true; };
        pre.onerror = () => { e.Loaded = true; };
        pre.src = newSrc;

        const imageModes={
          Stretch:{repeat: "no-repeat", size:"100% 100%", position:"center"},
          Repeat:{repeat:"repeat", size:"auto",position:"top-left"},
          "Repeat X":{repeat:"repeat-x", size:"auto 100%", position:"top left"},
          "Repeat Y":{repeat:"repeat-y", size:"100%", position:"top left"},
          Cover:{repeat:"no-repeat", size:"cover", position:"center"},
          Contain:{repeat:"no-repeat", size:"contain", position:"center"},
        }
        const mode = imageModes[id.ImageMode]||imageModes.Stretch;

        x.style.backgroundImage = `url(${newSrc})`;
        x.style.backgroundRepeat = mode.repeat;
        x.style.backgroundSize = mode.size;
        x.style.backgroundPosition = mode.position;
    }

    // ---- VIDEO ---- //
    else if (e.Type === "video") {
        x.onloadeddata = () => { e.Loaded = true; };
        x.onerror = () => { e.Loaded = true; };
        x.src = newSrc;
        x.load();
    }

    // ---- AUDIO ---- //
    else if (e.Type === "audio") {
        x.oncanplaythrough = () => { e.Loaded = true; };
        x.onerror = () => { e.Loaded = true; };
        x.src = newSrc;
        x.load();
    }

    // ---- IFRAME ---- //
    else if (e.Type === "iframe") {
        x.onload = () => { e.Loaded = true; };
        x.onerror = () => { e.Loaded = true; };
        x.src = newSrc;
    }

    else {
        // ukendt type = markér som loaded
        e.Loaded = true;
    }
}

			
function UpdateElement(e){
	//var StageScale=Math.min(window.innerWidth/StageWidth, window.innerHeight/StageHeight);
	var x=document.getElementById(e.ID);
//	if(x.style.display!="none"){
//	if(e.Opacity>0){
		x.style.left=e.X*StageScale+"px";
		x.style.top=e.Y*StageScale+"px";
		x.style.width=e.Width*StageScale+"px";
		x.style.height=e.Height*StageScale+"px";
		x.style.zIndex=e.Z+"";
		x.style.transform=" rotate("+e.Angle+"deg) skewX("+e.SkewX+"deg) skewY("+e.SkewY+"deg) translateX("+e.TranslateX*StageScale+"px) translateY("+e.TranslateY*StageScale+"px) translateZ("+e.TranslateZ*StageScale+"px) rotateX("+e.RotateX+"deg) rotateY("+e.RotateY+"deg) rotateZ("+e.RotateZ+"deg) scale3d("+e.Scale+","+e.Scale+","+e.Scale+")";
		x.style.opacity=e.Opacity/100+"";
		x.style.fontSize=e.FontSize*StageScale+"px";
	

		if(x.style.opacity<=0){
			x.style.display="none";
		}
		if(x.style.opacity>0){
			x.style.display="block";
		}
		if(e.dragging==true){
			//e.X=MouseX-(e.Width/2);
			//e.Y=MouseY-(e.Height/2);
			e.X=MouseX-e.initX;
			e.Y=MouseY-e.initY;
		}
		
		if(e.TransformOriginX!=undefined){
		x.style.transformOrigin=""+e.TransformOriginX*StageScale+"px "+e.TransformOriginY*StageScale+"px ";
		}
		if(e.ShowOrigin==true){
		var OriginMarker=`position: absolute; top: `+e.TransformOriginY*StageScale+`px; left: `+e.TransformOriginX*StageScale+`px; width: 5px; height: 5px; content: ''; background-color: #f0f; border-radius: 50%; transform: translate(-50%, -50%);`;
		//CreateOrigin.style=OriginMarker;
		e._originMarker.style=OriginMarker;
		

		}
    if(e.Parent=="stage"){
      e.MouseX=MouseX;
      e.MouseY=MouseY;
      e.GlobalX=e.X;
      e.GlobalY=e.Y;
      e.GlobalAngle=e.Angle;
    }else{
    e.MouseX=MouseX-e.X;
    e.MouseY=MouseY-e.Y;
    e.GlobalX=(e.X+GetParent(e).GlobalX)/GetParent(e).Scale;
    e.GlobalY=(e.Y+GetParent(e).GlobalY)/GetParent(e).Scale;
    e.GlobalAngle=(e.Angle+GetParent(e).GlobalAngle);
    }

	
	
}

function GenerateScene(id){
	var Div1=document.getElementById("stage");
	var x = document.createElement(id.Type);
		x.setAttribute("id", id.ID);
  Div1.appendChild(x);
  x.style.position="absolute";
  x.style.overflow=id.Overflow+"";
	x.style.width=id.Width*StageScale+"px";
	x.style.height=id.Height*StageScale+"px";
//  x.style.width=id.Width+"px";
//  x.style.height=id.Height+"px";
	x.style.opacity=id.Opacity+"%";
	x.style.transformStyle="preserve-3d";
	if(id.BackgroundImage!=undefined){
		x.style.backgroundImage="url("+id.BackgroundImage+")";
		x.style.backgroundRepeat="no-repeat";
		x.style.backgroundSize="100% 100%";
		}
  id.Opacity=0;
  UpdateElement(id);
  
}


function NormalizePolygon(points, count = 128) {

    // Fjern eventuelt gentaget slutpunkt
    points = points.map(p => [...p]);

    if (points.length > 1) {
        const first = points[0];
        const last = points[points.length - 1];

        if (first[0] === last[0] && first[1] === last[1]) {
            points.pop();
        }
    }

    if (points.length < 3 || count < points.length) {
        throw new Error("Invalid polygon or point count");
    }

    // Beregn polygonens omløbsretning
    let area = 0;

    for (let i = 0; i < points.length; i++) {
        const a = points[i];
        const b = points[(i + 1) % points.length];
        area += a[0] * b[1] - b[0] * a[1];
    }

    // Sørg for clockwise
    if (area < 0) points.reverse();

    // Find øverste punkt (ved lighed: venstre)
    let start = 0;

    for (let i = 1; i < points.length; i++) {
        if (
            points[i][1] < points[start][1] ||
            (points[i][1] === points[start][1] &&
             points[i][0] < points[start][0])
        ) {
            start = i;
        }
    }

    // Roter listen så startpunktet er først
    points = points.slice(start).concat(points.slice(0, start));

    // Beregn længden af alle kanter
    const lengths = [];
    let perimeter = 0;

    for (let i = 0; i < points.length; i++) {
        const a = points[i];
        const b = points[(i + 1) % points.length];

        const length = Math.hypot(
            b[0] - a[0],
            b[1] - a[1]
        );

        lengths.push(length);
        perimeter += length;
    }

    // Fordel ekstra segmenter proportionalt
    // med kantenes længde.
    const extra = count - points.length;

    const raw = lengths.map(l => extra * l / perimeter);
    const segments = raw.map(v => 1 + Math.floor(v));

    let remaining = count - segments.reduce((a, b) => a + b, 0);

    const fractions = raw
        .map((v, i) => ({ i, fraction: v - Math.floor(v) }))
        .sort((a, b) => b.fraction - a.fraction);

    for (let i = 0; i < remaining; i++) {
        segments[fractions[i].i]++;
    }

    // Generer de nye punkter
    const result = [];

    for (let i = 0; i < points.length; i++) {

        const a = points[i];
        const b = points[(i + 1) % points.length];
        const steps = segments[i];

        for (let j = 0; j < steps; j++) {

            const t = j / steps;

            result.push([
                a[0] + (b[0] - a[0]) * t,
                a[1] + (b[1] - a[1]) * t
            ]);
        }
    }

    // Returner CSS polygon
    return "polygon(" +
        result.map(p =>
    `${parseFloat(p[0].toFixed(3))}% ${parseFloat(p[1].toFixed(3))}%`
).join(", ") +
    ")";
}

function CreateCirclePoints(count = 128) {
    return Array.from({length: count}, (_, i) => {
        const angle = -Math.PI / 2 + i * Math.PI * 2 / count;

        return [
            50 + 50 * Math.cos(angle),
            50 + 50 * Math.sin(angle)
        ];
    });
}

var Shapes = {
    Square: NormalizePolygon([
        [0,0], [100,0], [100,100], [0,100]
    ]),

    Triangle: NormalizePolygon([
        [50,0], [0,100], [100,100]
    ]),

    Star: NormalizePolygon([
        [50,0], [61,35], [98,35], [68,57],
        [79,91], [50,70], [21,91], [32,57],
        [2,35], [39,35]
    ]),

    Sun: NormalizePolygon([
      [90.4, 79.5,],[ 74.1, 73.9,],[ 79.8, 90.1,],[ 65.9, 80,],[ 66.6, 97.2,],[ 56.3, 83.4,],[ 51.9, 100,],[ 46.2, 83.8,],[ 37.1, 98.4,],[ 36.3, 81.2,],[ 23.3, 92.5,],[ 27.7, 75.8,],[ 12, 82.8,],[ 21, 68.2,],[ 3.9, 70.1,],[ 16.9, 58.9,],[ 0, 55.7,],[ 15.7, 48.8,],[ 0.5, 40.8,],[ 17.6, 38.8,],[ 5.4, 26.6,],[ 22.3, 29.7,],[ 14.2, 14.6,],[ 29.5, 22.5,],[ 26.2, 5.6,],[ 38.4, 17.7,],[ 40.3, 0.6,],[ 48.4, 15.8,],[ 55.2, 0,],[ 58.5, 16.9,],[ 69.7, 3.8,],[ 67.9, 20.9,],[ 82.4, 11.7,],[ 75.6, 27.5,],[ 92.2, 23,],[ 81.1, 36.1,],[ 98.3, 36.7,],[ 83.7, 45.9,],[ 100, 51.5,],[ 83.4, 56.1,],[ 97.3, 66.2,],[ 80.1, 65.7,]
    ]),

	LeftArrow: NormalizePolygon([
	[40, 0], [40, 20], [100, 20], [100, 80], [40, 80], [40, 100], [0, 50]
	]),
	RightArrow: NormalizePolygon([
	[0, 20], [60, 20], [60, 0], [100, 50], [60, 100], [60, 80], [0, 80]
	]),
	Heart: NormalizePolygon([
	[10, 30], [10.536636352539062, 25.37851333618164], [12.130660057067871, 21.00779151916504], [14.6943941116333, 17.125385284423828], [18.082590103149414, 13.9368314743042], [22.114120483398438, 11.614754676818848], [26.57450294494629, 10.292223930358887], [31.22017478942871, 10.03661060333252], [35.80022048950195, 10.854037284851074], [40.064884185791016, 12.713350296020508], [43.78409957885742, 15.508646965026855], [46.761112213134766, 19.08409881591797], [48.832298278808594, 23.250038146972656], [49.878517150878906, 27.783220291137695], [50.14686965942383, 27.56409454345703], [51.24330520629883, 23.042804718017578], [53.3604621887207, 18.900035858154297], [56.376529693603516, 15.357457160949707], [60.12626647949219, 12.603241920471191], [64.41127014160156, 10.791312217712402], [69.0000991821289, 10.024585723876953], [73.64266204833984, 10.330988883972168], [78.08805084228516, 11.702988624572754], [82.09369659423828, 14.06943416595459], [85.44672393798828, 17.294912338256836], [87.96752166748047, 21.205303192138672], [89.512939453125, 25.593433380126953], [89.99944305419922, 30.220565795898438], [89.73600006103516, 34.874088287353516], [89.0020523071289, 39.477027893066406], [87.82596588134766, 43.98754119873047], [86.24864196777344, 48.3741455078125], [84.31636047363281, 52.616676330566406], [82.075927734375, 56.705116271972656], [79.57064056396484, 60.6370849609375], [76.83939361572266, 64.41580200195312], [73.91531372070312, 68.0474624633789], [70.82656860351562, 71.54032897949219], [67.59661102294922, 74.90313720703125], [64.24507904052734, 78.14488220214844], [60.788272857666016, 81.27421569824219], [57.23981475830078, 84.2992172241211], [53.61110305786133, 87.22755432128906], [49.91183090209961, 89.93374633789062], [46.21561050415039, 87.09107971191406], [42.59040451049805, 84.15840148925781], [39.04600524902344, 81.12860107421875], [35.593875885009766, 77.99415588378906], [32.2476692199707, 74.74691009521484], [29.02399444580078, 71.37808227539062], [25.942462921142578, 67.87886810302734], [23.02679443359375, 64.24042510986328], [20.305418014526367, 60.454627990722656], [17.811796188354492, 56.5152587890625], [15.584830284118652, 52.41944885253906], [13.66825008392334, 48.169803619384766], [12.10892105102539, 43.776771545410156], [10.952982902526855, 39.26110076904297], [10.240771293640137, 34.65473556518555], [10, 30]
	]),
	Lightning:NormalizePolygon([
	[41, 0], [72, 0], [55, 34], [75, 34], [27, 100], [44, 49], [25, 49]
	]),
  SnowFlake:NormalizePolygon([
    [59.1 , 28 , ],[ 59.1 , 0 , ],[ 40.9 , 0 , ],[ 40.9 , 28 , ],[ 21.1 , 8.2 , ],[ 8.2 , 21.1 , ],[ 28 , 40.9 , ],[ 0 , 40.9 , ],[ 0 , 59.1 , ],[ 28 , 59.1 , ],[ 8.2 , 78.9 , ],[ 21.1 , 91.8 , ],[ 40.9 , 72 , ],[ 40.9 , 100 , ],[ 59.1 , 100 , ],[ 59.1 , 72 , ],[ 78.9 , 91.8 , ],[ 91.8 , 78.9 , ],[ 72 , 59.1 , ],[ 100 , 59.1 , ],[ 100 , 40.9 , ],[ 72 , 40.9 , ],[ 91.8 , 21.1 , ],[ 78.9 , 8.2 ,]
  ]),
	Home:NormalizePolygon([
	[50.75, 0], [66.18, 18.24], [66.49, 8.61], [80, 9.04], [79.3, 30.82], [100, 51], [86.32, 51], [86.32, 100], [59, 100], [59, 74.28], [41, 74.28], [41, 100], [13.68, 100], [13.68, 51], [0, 51]
	]),
	Play:NormalizePolygon([
	[0, 0], [100, 50], [0, 100]
	]),
	Pause: NormalizePolygon([
	[0, 0], [40, 0], [40.25, 100], [60, 100], [60, 0], [100, 0], [100, 100], [60, 100], [0, 100]
	]),
	Diamond: NormalizePolygon([
	[50, 0], [100, 50], [50, 100], [0, 50]
	]),
	Keyhole: NormalizePolygon([
	[30.8, 54.6,],[ 3.7, 100,],[ 93.1, 99.7,],[ 68.1, 54.9,],[ 78.6, 51.7,],[ 87.4, 47.2,],[ 94.2, 41.7,],[ 98.5, 35.4,],[ 100, 28.4,],[ 98.8, 22.3,],[ 95.5, 16.7,],[ 88.8, 10.5,],[ 79.5, 5.5,],[ 70.6, 2.5,],[ 60.7, 0.7,],[ 50, 0,],[ 39.3, 0.7,],[ 29.4, 2.5,],[ 20.5, 5.5,],[ 11.2, 10.5,],[ 4.5, 16.7,],[ 1.2, 22.3,],[ 0, 28.4,],[ 1.5, 35.2,],[ 4.8, 40.5,],[ 10.9, 46.1,],[ 19.1, 50.7,],[ 29, 54.1,]
	]),
  LocationPin: NormalizePolygon([
	[90.2, 41.5,],[ 89.3, 32.7,],[ 88.1, 28.5,],[ 85.7, 22.6,],[ 83.6, 19,],[ 79.8, 14,],[ 75.4, 9.7,],[ 72, 7.2,],[ 66.6, 4.1,],[ 62.7, 2.6,],[ 54.4, 0.7,],[ 45.6, 0.7,],[ 41.4, 1.4,],[ 35.3, 3.3,],[ 29.7, 6.1,],[ 24.6, 9.7,],[ 18.8, 15.6,],[ 15.3, 20.8,],[ 12.6, 26.5,],[ 10.7, 32.7,],[ 9.9, 39.2,],[ 9.9, 47.2,],[ 10.8, 52.3,],[ 13.7, 59.9,],[ 16.3, 64.9,],[ 21.1, 72.2,],[ 32, 85,],[ 38.9, 91.6,],[ 47, 98.5,],[ 49.1, 99.4,],[ 51, 99.4,],[ 52.5, 98.9,],[ 54.9, 97.1,],[ 67.5, 85.8,],[ 78, 73.8,],[ 84.2, 64.6,],[ 87.7, 57.2,],[ 89.8, 49.7,],[ 90.2, 41.5,],[ 50, 57.3,],[ 45.1, 56.5,],[ 40.9, 54.2,],[ 37.5, 50.8,],[ 35.3, 46.5,],[ 34.5, 41.5,],[ 35.1, 37.3,],[ 37.1, 32.8,],[ 40.2, 29.3,],[ 44.4, 26.8,],[ 47.5, 25.9,],[ 50.8, 25.7,],[ 54.1, 26.3,],[ 57.8, 27.9,],[ 60.4, 29.8,],[ 62.9, 32.8,],[ 64.4, 35.7,],[ 65.3, 38.9,],[ 65.4, 42.4,],[ 64.9, 45.7,],[ 63.7, 48.7,],[ 62, 51.4,],[ 59.1, 54.2,],[ 56.4, 55.9,],[ 53.3, 56.9,],[ 50, 57.3,]	
  ]),
  CogWheel: NormalizePolygon([
  [59.1 , 12.2 , ],[ 59.1 , 0 , ],[ 40.9 , 0 , ],[ 40.9 , 12.2 , ],[ 29.7 , 16.8 , ],[ 21.1 , 8.2 , ],[ 8.2 , 21.1 , ],[ 16.8 , 29.7 , ],[ 12.2 , 40.9 , ],[ 0 , 40.9 , ],[ 0 , 59.1 , ],[ 12.2 , 59.1 , ],[ 16.8 , 70.3 , ],[ 8.2 , 78.9 , ],[ 21.1 , 91.8 , ],[ 29.7 , 83.2 , ],[ 40.9 , 87.8 , ],[ 40.9 , 100 , ],[ 59.1 , 100 , ],[ 59.1 , 87.8 , ],[ 70.3 , 83.2 , ],[ 78.9 , 91.8 , ],[ 91.8 , 78.9 , ],[ 83.2 , 70.3 , ],[ 87.8 , 59.1 , ],[ 100 , 59.1 , ],[ 100 , 40.9 , ],[ 87.8 , 40.9 , ],[ 83.2 , 29.7 , ],[ 91.8 , 21.1 , ],[ 78.9 , 8.2 , ],[ 70.3 , 16.8 , ],[ 59.5 , 12.3 ,]
  ]),
	SpeechBubble: NormalizePolygon([
	[5, 0], [95, 0], [98.5, 1.75], [100, 5], [100, 80], [98.25, 83.5], [95, 85], [85, 85], [85, 100], [70, 85], [5, 85], [1.5, 83], [0, 80], [0, 5], [1.5, 1.75]
	]),
  HalfCircle: NormalizePolygon([
    [0, 0,],[ 0.1, 5.5,],[ 0.7, 16.2,],[ 1.8, 26.6,],[ 3.4, 36.5,],[ 5.6, 45.9,],[ 8.2, 54.8,],[ 11.2, 63.1,],[ 14.7, 70.7,],[ 18.5, 77.6,],[ 22.6, 83.6,],[ 27, 88.8,],[ 29.4, 91.1,],[ 31.7, 93.1,],[ 34.2, 94.9,],[ 36.7, 96.4,],[ 39.3, 97.7,],[ 41.9, 98.7,],[ 44.6, 99.4,],[ 47.3, 99.9,],[ 50, 100,],[ 52.7, 99.9,],[ 55.4, 99.4,],[ 58.1, 98.7,],[ 60.7, 97.7,],[ 63.3, 96.4,],[ 65.8, 94.9,],[ 68.3, 93.1,],[ 70.6, 91.1,],[ 73, 88.8,],[ 77.4, 83.6,],[ 81.5, 77.6,],[ 85.3, 70.7,],[ 88.8, 63.1,],[ 91.8, 54.8,],[ 94.4, 45.9,],[ 96.6, 36.5,],[ 98.2, 26.6,],[ 99.3, 16.2,],[ 99.9, 5.5,],[ 100, 0,]
  ]),
};

Shapes.Circle = NormalizePolygon(CreateCirclePoints());

function GenerateElement(id){
	var Div1=document.getElementById(id.Parent);
	if(id.Parent=="undefined" || id.Parent==undefined){
		//alert(""+thisScene)
		Div1=document.getElementById("stage");
	
//		if(Scenes.length>=1){
//		Div1=elementId(""+Scenes[Scenes.length-1].ID);
//		}			
	}
	
	var x = document.createElement(id.Type);
		x.setAttribute("id", id.ID);
		if(id.Style!=undefined){
			x.style=id.Style;
		}
		if(id.Class!=undefined){
			x.className=id.Class;	
		}
		
		if(id.Shape != undefined){
			x.style.clipPath = Shapes[id.Shape];
		}
		x.style.overflow=id.Overflow+"";
		x.style.boxSizing="border-box";
		if(id.Click!=undefined){
		x.setAttribute("onclick", id.Click);
		}
		
		x.setAttribute("data-actor-id", id.ID);



		
		if (id.Source) {

			let resolvedSource = id.Source;
			try{
			if (
				window.parent &&
				window.parent.Project &&
				window.parent.Project.assets &&
				window.parent.Project.assets[resolvedSource]
			) {
				resolvedSource = window.parent.Project.assets[resolvedSource].url;
			}
			}catch(err){}

			// encode path
			resolvedSource = encodeURI(resolvedSource);

			// ---- IMG ---- //
			if (id.Type === "img") {
				x.onload = () => { id.Loaded = true; };
				x.onerror = () => { id.Loaded = true; };
				x.src = resolvedSource;
			}

			// ---- DIV ---- //
			else if (id.Type === "div") {
				const pre = new Image();
				pre.onload = () => { id.Loaded = true; };
				pre.onerror = () => { id.Loaded = true; };
				pre.src = resolvedSource;
        
        const imageModes={
          Stretch:{repeat: "no-repeat", size:"100% 100%", position:"center"},
          Repeat:{repeat:"repeat", size:"auto",position:"top-left"},
          "Repeat X":{repeat:"repeat-x", size:"auto 100%", position:"top left"},
          "Repeat Y":{repeat:"repeat-y", size:"100%", position:"top left"},
          Cover:{repeat:"no-repeat", size:"cover", position:"center"},
          Contain:{repeat:"no-repeat", size:"contain", position:"center"},
        }
        const mode = imageModes[id.ImageMode]||imageModes.Stretch;

        x.style.backgroundImage = `url(${resolvedSource})`;
        x.style.backgroundRepeat = mode.repeat;
        x.style.backgroundSize = mode.size;
        x.style.backgroundPosition = mode.position;
			}

			// ---- VIDEO ---- //
			else if (id.Type === "video") {
				x.onloadeddata = () => { id.Loaded = true; };
				x.onerror = () => { id.Loaded = true; };
				x.src = resolvedSource;
				x.load();
			}

			// ---- AUDIO ---- //
			else if (id.Type === "audio") {
				x.oncanplaythrough = () => { id.Loaded = true; };
				x.onerror = () => { id.Loaded = true; };
				x.src = resolvedSource;
				x.load();
			}

			// ---- IFRAME ---- //
			else if (id.Type === "iframe") {
				x.onload = () => { id.Loaded = true; };
				x.onerror = () => { id.Loaded = true; };
				x.src = resolvedSource;
			}

			else {
				id.Loaded = true;
			}

		} else {
			id.Loaded = true;
		}
		
		if(id.OutlineWidth!=undefined){
      x.style.borderWidth=id.OutlineWidth/10+"em";
    }
    if(id.OutlineColor!=undefined){
      x.style.borderColor=id.OutlineColor;
    }
    if(id.OutlineStyle!=undefined){
      x.style.borderStyle=id.OutlineStyle;
    }
    if(id.Corners!=undefined){
      x.style.borderRadius=id.Corners/10+"em";
    }

		if(id.TransformOriginX!=undefined){
		x.style.transformOrigin=""+id.TransformOriginX*StageScale+"px "+id.TransformOriginY*StageScale+"px ";
		}
		if(id.ShowOrigin==true){
		var OriginMarker=`position: absolute; top: `+id.TransformOriginY*StageScale+`px; left: `+id.TransformOriginX*StageScale+`px; width: 5px; height: 5px; content: ''; background-color: #f0f; border-radius: 50%; transform: translate(-50%, -50%);`
					;
		var CreateOrigin=document.createElement("div");
		CreateOrigin.style=OriginMarker;
		x.appendChild(CreateOrigin);
		}
		
		x.setAttribute("draggable",false);
		if(id.Color!=undefined){
		x.style.backgroundColor=id.Color+"";
		}
		if(id.TextColor!=undefined){
		x.style.color=id.TextColor+"";
		}
		if(id.BackgroundImage!=undefined){
		x.style.backgroundImage="url("+id.BackgroundImage+")";
		x.style.backgroundRepeat="no-repeat";
		x.style.backgroundSize="100% 100%";
		}
		function resolveLibraryAsset(path) {
			let resolved = path;

			try {
				if (
					window.parent &&
					window.parent !== window &&
					window.parent.Project &&
					window.parent.Project.assets &&
					window.parent.Project.assets[resolved]
				) {
					resolved = window.parent.Project.assets[resolved].url;
				}
			} catch (err) {}

			return encodeURI(resolved);
		}
		
		
		if (id.Mask) {
			let resolvedMask = id.Mask;
			try {
			if (
				window.parent &&
				window.parent.Project &&
				window.parent.Project.assets &&
				window.parent.Project.assets[resolvedMask]
			) {
				resolvedMask = window.parent.Project.assets[resolvedMask].url;
			}
			}catch(err){}
			// encode path
			resolvedMask = encodeURI(resolvedMask);
			

			x.style.maskImage = 'url("' + resolvedMask + '")';
			x.style.maskRepeat = "no-repeat";
			x.style.maskSize = "100% 100%";
			x.style.maskPosition = "center";
			x.style.maskMode = "alpha";

			x.style.webkitMaskImage = 'url("' + resolvedMask + '")';
			x.style.webkitMaskRepeat = "no-repeat";
			x.style.webkitMaskSize = "100% 100%";
			x.style.webkitMaskPosition = "center";
		}

		if(id.Z!=undefined){
		x.style.zIndex=id.Z+"";
		}
		
		if(id.Controls==true){
		x.setAttribute("controls", "controls");
		}
		if(id.Text!=undefined){
			var t = document.createTextNode(id.Text);
			t.innerHTML += id.Text;
			x.appendChild(t);
			x.innerHTML = id.Text;
		}
		if(id.InputType!=undefined){
			x.type=id.InputType;
		}
			//x.setAttribute("onpointerdown","mouseDown("+id.ID+",event);  "+id.MouseDown+";");
		if(id.Draggable==true){
			x.setAttribute("onpointerdown","mouseDown("+id.ID+",event);  "+id.MouseDown+";");
			x.setAttribute("onpointerup","AllMouseUps(); "+id.MouseUp+";"+id.DropFunction);
		}
		if(id.ClickThrough!=false){
			x.style.pointerEvents="none";
		} else{x.style.pointerEvents="auto";}
  Div1.appendChild(x);
  x.style.position="absolute";
  x.style.transformStyle="preserve-3d";
  
  		if(id.TransformOriginX!=undefined){
		x.style.transformOrigin=""+id.TransformOriginX*StageScale+"px "+id.TransformOriginY*StageScale+"px ";
		}
		if(id.ShowOrigin==true){
			if(!id._originMarker){
				
		var OriginMarker=`position: absolute; top: `+id.TransformOriginY*StageScale+`px; left: `+id.TransformOriginX*StageScale+`px; width: 5px; height: 5px; content: ''; background-color: #f0f; border-radius: 50%; transform: translate(-50%, -50%);`;
		
		CreateOrigin.style=OriginMarker;
		id._originMarker=CreateOrigin;
		x.appendChild(CreateOrigin);
		}
		}
    
 
  
  UpdateElement(id);
}

function mouseDown(e,event){
  PointerPosition(event);
  e.MouseIsDown=true;
	if(e.Draggable==true){
		//PointerPosition();
		e.initX=MouseX-e.X;
		e.initY=MouseY-e.Y;
    e.dragging=true;
	}
  
}


function mouseUp(e){
  //elementId(e.ID).pointerCancel(event.pointerId);
  e.MouseIsDown=false;
	e.dragging=false;
}

function AllMouseUps(){
  for (let i = 0; i < Actors.length; i++) {
    if(Actors[i].MouseIsDown==true){
      mouseUp(Actors[i]);
      //Actors[i].MouseUp;
      Actors[i].MouseIsDown=false;
      console.log(Actors[i].ID+": "+Actors[i].MouseIsDown);
    }
  }

}


/*function Collision(e1,e2){
	var rect1 = {x: e1.X, y: e1.Y, width: e1.Width, height: e1.Height}
	var rect2 = {x: e2.X, y: e2.Y, width: e2.Width, height: e2.Height}

	if (rect1.x < rect2.x + rect2.width &&
		rect1.x + rect1.width > rect2.x &&
		rect1.y < rect2.y + rect2.height &&
		rect1.y + rect1.height > rect2.y) {
			return true;
	}
}*/

function Collision(e1, e2, modifierX, modifierY) {
  // Justér bredde/højde ud fra skalering
  const rect1 = { 
    x: e1.X + modifierX, 
    y: e1.Y + modifierY, 
    width: e1.Width * (e1.Scale || 1), 
    height: e1.Height * (e1.Scale || 1) 
  };
  const rect2 = { 
    x: e2.X, 
    y: e2.Y, 
    width: e2.Width * (e2.Scale || 1), 
    height: e2.Height * (e2.Scale || 1) 
  };

  // Simpel overlap-test
  if (
    rect1.x < rect2.x + rect2.width &&
    rect1.x + rect1.width > rect2.x &&
    rect1.y < rect2.y + rect2.height &&
    rect1.y + rect1.height > rect2.y
  ) {
    // Beregn kollisionsside
    const dx = (rect1.x + rect1.width / 2) - (rect2.x + rect2.width / 2);
    const dy = (rect1.y + rect1.height / 2) - (rect2.y + rect2.height / 2);
    const width = (rect1.width + rect2.width) / 2;
    const height = (rect1.height + rect2.height) / 2;
    const crossWidth = width * dy;
    const crossHeight = height * dx;

    let side = null;
    if (Math.abs(dx) <= width && Math.abs(dy) <= height) {
      if (crossWidth > crossHeight) {
        side = (crossWidth > -crossHeight) ? "bottom" : "left";
      } else {
        side = (crossWidth > -crossHeight) ? "right" : "top";
      }
    }

    return {
      valueOf: () => true, // gør if (Collision(...)) muligt
      side
    };
  }

  return false;
}


var LT_IFrameMessageQueue = [];
var LT_IFrameMessagingInitialized = false;


//intro.Opacity=100;
function StartLoop(){
	if(SCORMTracking==true){
		SCORM_init();
	}
	gsap.ticker.add(Loop);

}

function FollowSLPlayer(){
	if(FollowSL==true){
		if(parent.document.getElementsByClassName('progress-bar-fill')[0]!=undefined){
			var progress=parseFloat(parent.document.getElementsByClassName('progress-bar-fill')[0].style.width);
			var TotalTime=GetScene().Timeline.duration();
			GetScene().Timeline.time((progress/100)*TotalTime);
		}
	}
}

function Loop() {
  // Kør Update med relevante parametre
  Update(
    DeltaRatio = gsap.ticker.deltaRatio(),
    FrameRatio = gsap.ticker.deltaRatio(),
    FollowSLPlayer(),
    runTriggers("Update"), // <-- eneste sted, hvor Update-triggers køres
	OnResize()
  );

  // Opdater perspektiv
  const stage = document.getElementById("stage");
  stage.style.perspective = "" + stage.style.width + "";

  // Opdater scener og elementer
  for (let i = 0; i < Scenes.length; i++) {
    UpdateElement(Scenes[i]);
  }

  for (let i = 0; i < Elements.length; i++) {
    UpdateElement(Elements[i]);
  }
  processIFrameMessages();
}

function processIFrameMessages() {
  while (LT_IFrameMessageQueue.length > 0) {
    const msg = LT_IFrameMessageQueue.shift();

    const actor = FindActorByID(msg.target);
    if (!actor) continue;

    actor[msg.property] = msg.value;
  }
}

function FindActorByID(id) {
  for (let i = 0; i < Actors.length; i++) {
    if (Actors[i].ID === id) return Actors[i];
  }
  return null;
}

function LTSetPropertyInIframe(iframeID, actorID, property, value) {
  const iframeActor = FindActorByID(iframeID);
  if (!iframeActor || !iframeActor.Loaded) return;

  const iframeEl = elementId(iframeActor.ID);
  if (!iframeEl || !iframeEl.contentWindow) return;

  iframeEl.contentWindow.postMessage({
    type: "LT_SET_ACTOR_PROPERTY",
    target: actorID,
    property: property,
    value: value
  }, "*");
}

function LTSetActorProperty(target, property, value) {
  parent.postMessage({
    type: "LT_SET_ACTOR_PROPERTY",
    target: target,
    property: property,
    value: value
  }, "*");
}

function repeatOften(event) {
  // Kør Update og triggere
  Update(runTriggers("Update"));
 

  // Opdater scener og elementer
  for (let i = 0; i < Scenes.length; i++) {
    UpdateElement(Scenes[i]);
  }

  for (let i = 0; i < Elements.length; i++) {
    UpdateElement(Elements[i]);
  }

  // Loop videre
  requestAnimationFrame(repeatOften);
}


function init(){

	initIFrameMessaging();
	Build();
		document.getElementById("stage").style.overflow=Overflow+"";
//	elementId("stage").style.overflowX="clip";
//	var SceneNumber=0;
	//MouseListener();
	for(var i=0;i<Scenes.length;i++){
	GenerateScene(Scenes[i]);
	}
	for(var i=0;i<Elements.length;i++){
	GenerateElement(Elements[i]);
	
	}
	attachTriggerListener("stage", "MouseDown");
	attachTriggerListener("stage", "MouseUp");
	KeyboardListener();
	

	if (Scenes[0]!=undefined){
		Scenes[0].Opacity=100;
		elementId(""+Scenes[0].ID).style.display="block";
		Scenes[0].Timeline.restart();
		}

		StartLoop();
		runTriggers("SceneStart");
		SceneStart();
	   
}

function initIFrameMessaging() {
  if (LT_IFrameMessagingInitialized) return;
  LT_IFrameMessagingInitialized = true;

  window.addEventListener("message", function(event) {
    const msg = event.data;

    if (!msg) return;

    // Vi accepterer kun vores egen type
    if (msg.type === "LT_SET_ACTOR_PROPERTY") {
      LT_IFrameMessageQueue.push(msg);
    }
  });
}

var duplicateCount = 0;

function DuplicateActor(baseID, count, overrides = {}) {
  const original = Elements.find(el => el.ID === baseID);
  if (!original) {
    console.warn(`Element med ID "${baseID}" blev ikke fundet.`);
    return;
  }

  for (let i = 1; i <= count; i++) {
    duplicateActorRecursive(original, null, overrides, i);
  }
}

// Hjælpefunktion: dupliker actor + børn
function duplicateActorRecursive(actor, newParentID, overrides = {}, copyIndex = 1) {
  const clone = {};

  // Find børn af originalen FØR vi pusher clone ind i Elements
  const children = Elements.filter(el => el.Parent === actor.ID);

  // Kopiér værdier fra originalen
  for (const key in actor) {
    const value = actor[key];
    if (typeof value !== "function" && key !== "CustomProps") {
      clone[key] = Array.isArray(value)
        ? [...value]
        : (value && typeof value === "object")
        ? { ...value }
        : value;
    }
  }

  // Unikt ID
  duplicateCount++;
  clone.ID = `${actor.ID}${duplicateCount}`;

  // Hvis vi duplikerer et barn, skal det pege på den nye forælder
  if (newParentID) clone.Parent = newParentID;

  // Anvend overrides
  applyDuplicateOverrides(clone, overrides, actor, copyIndex);

  // Tilføj til Elements
  GenerateElement(clone);
  window[clone.ID] = clone;
  Elements.push(clone);

  // Dupliker børn rekursivt, med deres nye parent = denne klones ID
  for (const child of children) {
    duplicateActorRecursive(child, clone.ID, copyIndex);
  }

  return clone;
}

function applyDuplicateOverrides(clone, overrides, original, copyIndex) {
  if (!overrides) return;

  for (const key in overrides) {
    const value = overrides[key];

    if (key === "Parent" && clone.Parent) continue;

    // +200 osv.
	  if (typeof value === "string") {
	  const trimmed = value.trim();
	  const op = trimmed[0];

	  if ("+-*/".includes(op)) {
		const num = parseFloat(trimmed.slice(1));
		if (!isNaN(num)) {
		  const base = Number(original[key]) || 0;

		  if (op === "+") clone[key] = base + num * copyIndex;
		  if (op === "-") clone[key] = base - num * copyIndex;
		  if (op === "*") clone[key] = base * Math.pow(num, copyIndex);
		  if (op === "/") clone[key] = num !== 0 ? base / Math.pow(num, copyIndex) : base;

		  continue;
		}
	  }
	}
    // {i} replacement
    if (typeof value === "string" && value.includes("{i}")) {
      clone[key] = value.replace(/\{i\}/g, copyIndex);
      continue;
    }

    // 👉 NY: eval expressions
    if (typeof value === "string") {
      try {
        const fn = new Function("i", "original", `
          return ${value};
        `);
        clone[key] = fn(copyIndex, original);
        continue;
      } catch (e) {
        // fallback til string hvis det fejler
        clone[key] = value;
        continue;
      }
    }

    clone[key] = value;
  }
}

function DuplicateSceneAsActor(sceneID, options = {}) {
  const originalScene = Scenes.find(s => s.ID === sceneID);
  if (!originalScene) {
    console.warn(`Scene med ID "${sceneID}" blev ikke fundet.`);
    return;
  }

  // 1️⃣ Lav en “scene-actor” som container
  const sceneClone = {
    ...originalScene,
    ID: options.newID || `${originalScene.ID}_copy${++duplicateCount}`,
    Parent: options.parent || "stage", // default til stage
	Opacity:100,
    Children: [],
  };

  // 2️⃣ Tilføj scene-actor til Elements
  //sceneClone.Opacity=100;
  //Elements.push(sceneClone);
  GenerateElement(sceneClone);
  Elements.push(sceneClone);

  // 3️⃣ Dupliker alle actors i scenen
  const sceneActors = Elements.filter(a => a.Parent === sceneID); // actors i original scene
  for (const actor of sceneActors) {
    duplicateActorRecursive(actor, sceneClone.ID);
  }

  return sceneClone;
  
}



function DeleteActor(a) {
  if (!a) return;

  const children = Elements.filter(el => el.Parent === a.ID).slice();

  for (const child of children) {
    DeleteActor(child);
  }

  if (typeof gsap !== "undefined") {
    gsap.killTweensOf(a);
  }

  const el = document.getElementById(a.ID);

  const index = Elements.findIndex(v => v.ID === a.ID);
  if (index !== -1) {
    Elements.splice(index, 1);
  }

  if (el) {
    el.remove();
  }

  delete window[a.ID];
}



function ShuffleEnsembleProperty(ensemble, property) {
  const values = ensemble.map(a => a[property]);
  for (let i = values.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [values[i], values[j]] = [values[j], values[i]];
  }
  ensemble.forEach((a, i) => a[property] = values[i]);
}

function rand(amount = 0) {
  return (Math.random() - 0.5) * amount;
}

function randRange(min, max) {
  return min + Math.random() * (max - min);
}

function Burst(actorID, options = {}) {
  const {
    count = 20,
    distance = 300,
    distanceRandom = 0,
    duration = 1,
    durationRandom = 0,
    spread = 360,
    startAngle = 0,
    angleRandom = 0,
    xRandom = 0,
    yRandom = 0,
    fade = true,
    remove = true,
    scaleMin = 1,
    scaleMax = 1,
    opacityRandom = 0,
    rotationRandom = 0,
    stagger = 0,
    ease = "power2.out",
    //gravity = 0
  } = options;

  const original = Elements.find(el => el.ID === actorID);
  if (!original) return;

  for (let i = 0; i < count; i++) {
    const clone = duplicateActorRecursive(original, null);
    if (!clone) continue;

    const spawnX = original.X + rand(xRandom);
    const spawnY = original.Y + rand(yRandom);

    clone.X = spawnX;
    clone.Y = spawnY;
	clone.Opacity=100;

    clone.Scale = randRange(scaleMin, scaleMax);

    if (rotationRandom) {
      clone.RotateZ = rand(rotationRandom);
    }

    if (opacityRandom) {
      clone.Opacity = Math.max(0, Math.min(100, (clone.Opacity ?? 100) + rand(opacityRandom)));
    }

    const angleDeg = startAngle + Math.random() * spread + rand(angleRandom);
    const angleRad = angleDeg * Math.PI / 180;

    const finalDistance = distance + rand(distanceRandom);
    const finalDuration = Math.max(0.01, duration + rand(durationRandom));

    const targetX = spawnX + Math.cos(angleRad) * finalDistance;
    const targetY = spawnY + Math.sin(angleRad) * finalDistance;


    const tweenProps = {
      X: targetX,
      Y: targetY,
      duration: finalDuration,
      delay: i * stagger,
      ease: ease,
      onComplete: () => {
        if (remove) DeleteActor(clone);
      }
    };

    if (fade) tweenProps.Opacity = 0;


    gsap.to(clone, tweenProps);
  }
}

function SceneStartTrigger() {
  runTriggers("SceneStart");
}

  // global state
  window._MouseState = {
    isDown: false,
    actor: null
  };

function KeyboardListener() {
  window._KeyState = window._KeyState || {};

  document.addEventListener("keydown", (e) => {
    if (e.repeat) return;

    window._KeyState.isDown = true;
    window._KeyState.code = e.code;
    window._KeyState.key = e.key;
    window.Key = window._KeyState;

    runKeyTriggers("MouseDown", e.code);
  });

  document.addEventListener("keyup", (e) => {
    window._KeyState.isDown = false;
    window._KeyState.code = e.code;
    window._KeyState.key = e.key;
    window.Key = window._KeyState;

    runKeyTriggers("MouseUp", e.code);
  });
}

function runKeyTriggers(eventName, keyCode,event) {
  if (!Array.isArray(Triggers)) return;

  for (const trigger of Triggers) {
    if (!trigger || trigger.event !== eventName) continue;
    if (!trigger.key || trigger.key !== keyCode) continue;

    const actorId = trigger.target || null;

    window.TriggerTarget = actorId;
    executeTrigger(trigger);
  }

  window.TriggerTarget = null;
}
function getDOMEventType(eventType){
  switch(eventType){
    case "MouseDown":
      return "pointerdown";
    case "MouseUp":
      return "pointerup";
      default: return eventType.toLowerCase();
  }
}
function attachTriggerListener(containerId, eventType) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const domEvent=getDOMEventType(eventType);

  container.addEventListener(domEvent, (e) => {
    const targetEl = e.target.closest("[data-actor-id]");
    if (!targetEl) return;

    const actorId = targetEl.getAttribute("data-actor-id");
    const actorObj = window[actorId];
    if(eventType=="MouseDown" && actorObj){
      actorObj.MouseIsDown=true;
      PointerPosition(event);
    }
    if(eventType=="MouseUp" && actorObj){
      AllMouseUps();
    }

  

    // Actorens egen MouseDown / MouseUp
    if (actorObj && actorObj[eventType]) {
      try {
        new Function(actorObj[eventType])();
      } catch (err) {
        console.warn(`Fejl i ${eventType} for ${actorId}:`, err);
      }
    }

    // Kør triggers for dette event og target
    runTriggers(eventType, actorId);
  });
}
function getTriggerCode(item) {
  if (!item) return "";
  return typeof item === "string" ? item : (item.code || "");
}

function evaluateTriggerCondition(cond, trigger) {
  const code = getTriggerCode(cond);
  if (!code) return true;

  try {
    return !!new Function("return (" + code + ")")();
  } catch (err) {
    console.warn("Fejl i trigger condition:", {
      trigger,
      condition: cond,
      code,
      err
    });
    return false;
  }
}

function runTriggerAction(act, trigger) {
  const code = getTriggerCode(act);
  if (!code) return;

  try {
    new Function(code)();
  } catch (err) {
    console.warn("Fejl i trigger action:", {
      trigger,
      action: act,
      code,
      err
    });
  }
}

function executeTrigger(trigger) {
  if (!trigger) return;

  const conditions = Array.isArray(trigger.conditions) ? trigger.conditions : [];
  let conditionMet = true;

  for (const cond of conditions) {
    if (!cond) continue;

    if (!evaluateTriggerCondition(cond, trigger)) {
      conditionMet = false;
      break;
    }
  }

  // init fire flag
  if (trigger._hasFired == null) {
    trigger._hasFired = false;
  }

  if (conditionMet) {
    switch (trigger.fireMode) {
      case "once":
        if (!trigger._hasFired) {
          (trigger.actions || []).forEach(act => runTriggerAction(act, trigger));
          trigger._hasFired = true;
        }
        break;

      case "onceWhileTrue":
        if (!trigger._hasFired) {
          (trigger.actions || []).forEach(act => runTriggerAction(act, trigger));
          trigger._hasFired = true;
        }
        break;

      case "whiletrue":
      default:
        (trigger.actions || []).forEach(act => runTriggerAction(act, trigger));
        break;
    }
  } else {
    if (trigger.fireMode === "onceWhileTrue") {
      trigger._hasFired = false;
    }
  }
}

function runTriggers(eventName, targetActorId = null) {
  if (!Array.isArray(Triggers)) return;

  for (const trigger of Triggers) {
    if (!trigger || trigger.event !== eventName) continue;

    // hvis trigger har target, skal det matche
    if (trigger.target != null && trigger.target !== targetActorId) continue;

    executeTrigger(trigger);
  }
}

var Actors=Elements;

// ---------- Ensemble helpers ----------
window.Ensembles = window.Ensembles || {};

window._getEnsembleStoreFor = function(name) {
  if (typeof name === "string" && name.startsWith("_")) {
    window.Ensembles = window.Ensembles || {};
    return window.Ensembles;
  }
  window._triggerEnsembles = window._triggerEnsembles || {};
  return window._triggerEnsembles;
};

function GatherEnsemble(name, property, value) {
  if (!window.Actors) return;
  const result = Actors.filter(a => a[property] == value);
  window[name] = result;
  return result;
}

function FilterEnsemble(name, property, compare, value) {
  if (!window[name]) return;
  const result = window[name].filter(a => {
    try {
      return eval(`a["${property}"] ${compare} ${value}`);
    } catch {
      return false;
    }
  });
  window[name] = result;
  return result;
}


function GetParent(a){
 return window[a.Parent]; 
}

function SetGlobalX(a, value){
	if(a.Parent=="stage"){a.X=value}else{
  a.X=(value - GetParent(a).GlobalX)/GetParent(a).Scale;
	}
}

function SetGlobalY(a, value){
	if(a.Parent=="stage"){a.Y=value}else{
  a.Y=(value - GetParent(a).GlobalY)/GetParent(a).Scale;
	}
}

function SetGlobalAngle(a, value){
	if(a.Parent=="stage"){a.Angle=value}else{
  a.Angle=(value - GetParent(a).GlobalAngle);
	}
}



function SyncMediaToTimeline(MediaActor,MediaScene,Tolerance,Offset){

  const mediaActor = MediaActor;
  const media = elementId(MediaActor.ID);
  if (!media) return;

  const scene = MediaScene;
  if (!scene || !scene.Timeline) return;

  const tl = scene.Timeline;

  const tolerance = Tolerance;
  //const offset = Offset;

  // --- Install visibility sync only once per media/scene pair ---
  const visibilitySyncKey = "__ltVisibilitySync_" + MediaActor.ID;

  if (!media[visibilitySyncKey]) {
    media[visibilitySyncKey] = true;

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        media.pause();
      }
    });
  }

  const timelineTime = tl.time();
  const desiredMediaTime = Offset;

  const hasDuration = Number.isFinite(media.duration) && media.duration > 0;

  // --- If media metadata is not ready yet, only handle pause/play safely ---
  if (!hasDuration) {
    if (tl.paused() || document.hidden) {
      if (!media.paused) media.pause();
      return;
    }

    if (!tl.paused() && !document.hidden && media.paused && timelineTime >= offset) {
      media.play().catch(() => {});
    }

    return;
  }

  // --- Before media start: park at 0 and pause ---
  if (desiredMediaTime <= 0) {
    if (Math.abs(media.currentTime) > tolerance) {
      media.currentTime = 0;
    }

    if (!media.paused) {
      media.pause();
    }

    return;
  }

  // --- After media end: park at end and pause ---
  if (desiredMediaTime >= media.duration) {
    if (Math.abs(media.currentTime - media.duration) > tolerance) {
      media.currentTime = media.duration;
    }

    if (!media.paused) {
      media.pause();
    }

    return;
  }

  // --- Clamp target time into legal media range ---
  let targetTime = desiredMediaTime;

  if (targetTime < 0) targetTime = 0;
  if (targetTime > media.duration) targetTime = media.duration;

  const drift = Math.abs(media.currentTime - targetTime);

  // --- Drift correction ---
  if (drift > tolerance) {
    media.currentTime = targetTime;
  }

  // --- Pause if timeline is paused or tab is hidden ---
  if ((tl.paused() || document.hidden) && !media.paused) {
    media.pause();
    return;
  }

  // --- Play only when timeline is active and offset has been reached ---
  if (!tl.paused() && !document.hidden && media.paused) {
    if (timelineTime >= 0) {
      media.play().catch(() => {});
    }
  }

}
