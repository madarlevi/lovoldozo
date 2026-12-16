gdjs.GameCode = {};
gdjs.GameCode.localVariables = [];
gdjs.GameCode.idToCallbackMap = new Map();
gdjs.GameCode.GDhatterObjects1= [];
gdjs.GameCode.GDhatterObjects2= [];
gdjs.GameCode.GDplayerObjects1= [];
gdjs.GameCode.GDplayerObjects2= [];
gdjs.GameCode.GDfegyverObjects1= [];
gdjs.GameCode.GDfegyverObjects2= [];
gdjs.GameCode.GDfireballObjects1= [];
gdjs.GameCode.GDfireballObjects2= [];
gdjs.GameCode.GDspawnObjects1= [];
gdjs.GameCode.GDspawnObjects2= [];
gdjs.GameCode.GDenemyObjects1= [];
gdjs.GameCode.GDenemyObjects2= [];
gdjs.GameCode.GDTextObjects1= [];
gdjs.GameCode.GDTextObjects2= [];
gdjs.GameCode.GDHpObjects1= [];
gdjs.GameCode.GDHpObjects2= [];
gdjs.GameCode.GDhatarObjects1= [];
gdjs.GameCode.GDhatarObjects2= [];


gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDfireballObjects1Objects = Hashtable.newFrom({"fireball": gdjs.GameCode.GDfireballObjects1});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDspawnObjects1Objects = Hashtable.newFrom({"spawn": gdjs.GameCode.GDspawnObjects1});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDenemyObjects1Objects = Hashtable.newFrom({"enemy": gdjs.GameCode.GDenemyObjects1});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDenemyObjects1Objects = Hashtable.newFrom({"enemy": gdjs.GameCode.GDenemyObjects1});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDfireballObjects1Objects = Hashtable.newFrom({"fireball": gdjs.GameCode.GDfireballObjects1});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDenemyObjects1Objects = Hashtable.newFrom({"enemy": gdjs.GameCode.GDenemyObjects1});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDplayerObjects1Objects = Hashtable.newFrom({"player": gdjs.GameCode.GDplayerObjects1});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDplayerObjects1Objects = Hashtable.newFrom({"player": gdjs.GameCode.GDplayerObjects1});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDhatarObjects1Objects = Hashtable.newFrom({"hatar": gdjs.GameCode.GDhatarObjects1});
gdjs.GameCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("hatter"), gdjs.GameCode.GDhatterObjects1);
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "loves");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "spawn");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "sebzodes");
}
{gdjs.evtTools.camera.setCameraX(runtimeScene, gdjs.evtTools.window.getWindowInnerWidth() / 2, "", 0);
}
{gdjs.evtTools.camera.setCameraY(runtimeScene, gdjs.evtTools.window.getWindowInnerHeight() / 2, "", 0);
}
{for(var i = 0, len = gdjs.GameCode.GDhatterObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDhatterObjects1[i].setCenterPositionInScene(gdjs.evtTools.window.getWindowInnerWidth() / 2,gdjs.evtTools.window.getWindowInnerHeight() / 2);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "w");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("fegyver"), gdjs.GameCode.GDfegyverObjects1);
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.GameCode.GDplayerObjects1);
{for(var i = 0, len = gdjs.GameCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDplayerObjects1[i].setPosition((gdjs.GameCode.GDplayerObjects1[i].getPointX("")),gdjs.GameCode.GDplayerObjects1[i].getY() -(3));
}
}
{for(var i = 0, len = gdjs.GameCode.GDfegyverObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDfegyverObjects1[i].setPosition((gdjs.GameCode.GDfegyverObjects1[i].getPointX("")),gdjs.GameCode.GDfegyverObjects1[i].getY() -(3));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "s");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("fegyver"), gdjs.GameCode.GDfegyverObjects1);
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.GameCode.GDplayerObjects1);
{for(var i = 0, len = gdjs.GameCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDplayerObjects1[i].setPosition((gdjs.GameCode.GDplayerObjects1[i].getPointX("")),gdjs.GameCode.GDplayerObjects1[i].getY() +(3));
}
}
{for(var i = 0, len = gdjs.GameCode.GDfegyverObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDfegyverObjects1[i].setPosition((gdjs.GameCode.GDfegyverObjects1[i].getPointX("")),gdjs.GameCode.GDfegyverObjects1[i].getY() +(3));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "a");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("fegyver"), gdjs.GameCode.GDfegyverObjects1);
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.GameCode.GDplayerObjects1);
{for(var i = 0, len = gdjs.GameCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDplayerObjects1[i].setPosition(gdjs.GameCode.GDplayerObjects1[i].getX() -(3),(gdjs.GameCode.GDplayerObjects1[i].getPointY("")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDfegyverObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDfegyverObjects1[i].setPosition(gdjs.GameCode.GDfegyverObjects1[i].getX() -(3),(gdjs.GameCode.GDfegyverObjects1[i].getPointY("")));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "d");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("fegyver"), gdjs.GameCode.GDfegyverObjects1);
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.GameCode.GDplayerObjects1);
{for(var i = 0, len = gdjs.GameCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDplayerObjects1[i].setPosition(gdjs.GameCode.GDplayerObjects1[i].getX() +(3),(gdjs.GameCode.GDplayerObjects1[i].getPointY("")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDfegyverObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDfegyverObjects1[i].setPosition(gdjs.GameCode.GDfegyverObjects1[i].getX() +(3),(gdjs.GameCode.GDfegyverObjects1[i].getPointY("")));
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("fegyver"), gdjs.GameCode.GDfegyverObjects1);
{for(var i = 0, len = gdjs.GameCode.GDfegyverObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDfegyverObjects1[i].rotateTowardPosition(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0), 1000, runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_1 = false;
isConditionTrue_1 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_1) {
isConditionTrue_1 = false;
isConditionTrue_1 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "loves") > 0.5;
}
isConditionTrue_0 = isConditionTrue_1;
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("fegyver"), gdjs.GameCode.GDfegyverObjects1);
gdjs.GameCode.GDfireballObjects1.length = 0;

{for(var i = 0, len = gdjs.GameCode.GDfegyverObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDfegyverObjects1[i].getBehavior("FireBullet").FireTowardPosition((gdjs.GameCode.GDfegyverObjects1[i].getPointX("lo")), (gdjs.GameCode.GDfegyverObjects1[i].getPointY("lo")), gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDfireballObjects1Objects, gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0), 200, null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDfireballObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDfireballObjects1[i].getBehavior("Resizable").setSize(50, 50);
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "loves");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("spawn"), gdjs.GameCode.GDspawnObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.pickRandomObject(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDspawnObjects1Objects);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "spawn") > 2;
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.GameCode.GDplayerObjects1);
/* Reuse gdjs.GameCode.GDspawnObjects1 */
gdjs.GameCode.GDenemyObjects1.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDenemyObjects1Objects, (( gdjs.GameCode.GDspawnObjects1.length === 0 ) ? 0 :gdjs.GameCode.GDspawnObjects1[0].getPointX("")), (( gdjs.GameCode.GDspawnObjects1.length === 0 ) ? 0 :gdjs.GameCode.GDspawnObjects1[0].getPointY("")), "");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "spawn");
}
{for(var i = 0, len = gdjs.GameCode.GDenemyObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDenemyObjects1[i].getBehavior("Resizable").setSize(200, 200);
}
}
{for(var i = 0, len = gdjs.GameCode.GDenemyObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDenemyObjects1[i].addForceTowardPosition((( gdjs.GameCode.GDplayerObjects1.length === 0 ) ? 0 :gdjs.GameCode.GDplayerObjects1[0].getPointX("")), (( gdjs.GameCode.GDplayerObjects1.length === 0 ) ? 0 :gdjs.GameCode.GDplayerObjects1[0].getPointY("")), 50, 1);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("enemy"), gdjs.GameCode.GDenemyObjects1);
gdjs.copyArray(runtimeScene.getObjects("fireball"), gdjs.GameCode.GDfireballObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDenemyObjects1Objects, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDfireballObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDenemyObjects1 */
/* Reuse gdjs.GameCode.GDfireballObjects1 */
{for(var i = 0, len = gdjs.GameCode.GDenemyObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDenemyObjects1[i].getBehavior("Health").Hit(1, true, true, null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDfireballObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDfireballObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("enemy"), gdjs.GameCode.GDenemyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDenemyObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDenemyObjects1[i].getBehavior("Health").IsDead(null) ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDenemyObjects1[k] = gdjs.GameCode.GDenemyObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDenemyObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDenemyObjects1 */
{for(var i = 0, len = gdjs.GameCode.GDenemyObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDenemyObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("enemy"), gdjs.GameCode.GDenemyObjects1);
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.GameCode.GDplayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDenemyObjects1Objects, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDplayerObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "sebzodes") > 1;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDplayerObjects1 */
{for(var i = 0, len = gdjs.GameCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDplayerObjects1[i].getBehavior("Health").Hit(1, true, true, null);
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "sebzodes");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.GameCode.GDplayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDplayerObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDplayerObjects1[i].getBehavior("Health").IsDead(null) ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDplayerObjects1[k] = gdjs.GameCode.GDplayerObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDplayerObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Halal", false);
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Hp"), gdjs.GameCode.GDHpObjects1);
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.GameCode.GDplayerObjects1);
{for(var i = 0, len = gdjs.GameCode.GDHpObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHpObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString((( gdjs.GameCode.GDplayerObjects1.length === 0 ) ? 0 :gdjs.GameCode.GDplayerObjects1[0].getBehavior("Health").Health(null))));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("hatar"), gdjs.GameCode.GDhatarObjects1);
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.GameCode.GDplayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDplayerObjects1Objects, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDhatarObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("fegyver"), gdjs.GameCode.GDfegyverObjects1);
/* Reuse gdjs.GameCode.GDplayerObjects1 */
{for(var i = 0, len = gdjs.GameCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDplayerObjects1[i].setPosition(650,350);
}
}
{for(var i = 0, len = gdjs.GameCode.GDfegyverObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDfegyverObjects1[i].setPosition(612,374);
}
}
}

}


};

gdjs.GameCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.GameCode.GDhatterObjects1.length = 0;
gdjs.GameCode.GDhatterObjects2.length = 0;
gdjs.GameCode.GDplayerObjects1.length = 0;
gdjs.GameCode.GDplayerObjects2.length = 0;
gdjs.GameCode.GDfegyverObjects1.length = 0;
gdjs.GameCode.GDfegyverObjects2.length = 0;
gdjs.GameCode.GDfireballObjects1.length = 0;
gdjs.GameCode.GDfireballObjects2.length = 0;
gdjs.GameCode.GDspawnObjects1.length = 0;
gdjs.GameCode.GDspawnObjects2.length = 0;
gdjs.GameCode.GDenemyObjects1.length = 0;
gdjs.GameCode.GDenemyObjects2.length = 0;
gdjs.GameCode.GDTextObjects1.length = 0;
gdjs.GameCode.GDTextObjects2.length = 0;
gdjs.GameCode.GDHpObjects1.length = 0;
gdjs.GameCode.GDHpObjects2.length = 0;
gdjs.GameCode.GDhatarObjects1.length = 0;
gdjs.GameCode.GDhatarObjects2.length = 0;

gdjs.GameCode.eventsList0(runtimeScene);
gdjs.GameCode.GDhatterObjects1.length = 0;
gdjs.GameCode.GDhatterObjects2.length = 0;
gdjs.GameCode.GDplayerObjects1.length = 0;
gdjs.GameCode.GDplayerObjects2.length = 0;
gdjs.GameCode.GDfegyverObjects1.length = 0;
gdjs.GameCode.GDfegyverObjects2.length = 0;
gdjs.GameCode.GDfireballObjects1.length = 0;
gdjs.GameCode.GDfireballObjects2.length = 0;
gdjs.GameCode.GDspawnObjects1.length = 0;
gdjs.GameCode.GDspawnObjects2.length = 0;
gdjs.GameCode.GDenemyObjects1.length = 0;
gdjs.GameCode.GDenemyObjects2.length = 0;
gdjs.GameCode.GDTextObjects1.length = 0;
gdjs.GameCode.GDTextObjects2.length = 0;
gdjs.GameCode.GDHpObjects1.length = 0;
gdjs.GameCode.GDHpObjects2.length = 0;
gdjs.GameCode.GDhatarObjects1.length = 0;
gdjs.GameCode.GDhatarObjects2.length = 0;


return;

}

gdjs['GameCode'] = gdjs.GameCode;
