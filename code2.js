gdjs.HalalCode = {};
gdjs.HalalCode.localVariables = [];
gdjs.HalalCode.idToCallbackMap = new Map();
gdjs.HalalCode.GDNewTextObjects1= [];
gdjs.HalalCode.GDNewTextObjects2= [];
gdjs.HalalCode.GDfomenuObjects1= [];
gdjs.HalalCode.GDfomenuObjects2= [];
gdjs.HalalCode.GDbgObjects1= [];
gdjs.HalalCode.GDbgObjects2= [];


gdjs.HalalCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("fomenu"), gdjs.HalalCode.GDfomenuObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.HalalCode.GDfomenuObjects1.length;i<l;++i) {
    if ( gdjs.HalalCode.GDfomenuObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.HalalCode.GDfomenuObjects1[k] = gdjs.HalalCode.GDfomenuObjects1[i];
        ++k;
    }
}
gdjs.HalalCode.GDfomenuObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Menu", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewText"), gdjs.HalalCode.GDNewTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("fomenu"), gdjs.HalalCode.GDfomenuObjects1);
{gdjs.evtTools.camera.setCameraX(runtimeScene, gdjs.evtTools.window.getWindowInnerWidth() / 2, "", 0);
}
{gdjs.evtTools.camera.setCameraY(runtimeScene, gdjs.evtTools.window.getWindowInnerHeight() / 2, "", 0);
}
{for(var i = 0, len = gdjs.HalalCode.GDfomenuObjects1.length ;i < len;++i) {
    gdjs.HalalCode.GDfomenuObjects1[i].setCenterXInScene(gdjs.evtTools.window.getWindowInnerWidth() / 2);
}
}
{for(var i = 0, len = gdjs.HalalCode.GDNewTextObjects1.length ;i < len;++i) {
    gdjs.HalalCode.GDNewTextObjects1[i].setCenterXInScene(gdjs.evtTools.window.getWindowInnerWidth() / 2);
}
}
}

}


};

gdjs.HalalCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.HalalCode.GDNewTextObjects1.length = 0;
gdjs.HalalCode.GDNewTextObjects2.length = 0;
gdjs.HalalCode.GDfomenuObjects1.length = 0;
gdjs.HalalCode.GDfomenuObjects2.length = 0;
gdjs.HalalCode.GDbgObjects1.length = 0;
gdjs.HalalCode.GDbgObjects2.length = 0;

gdjs.HalalCode.eventsList0(runtimeScene);
gdjs.HalalCode.GDNewTextObjects1.length = 0;
gdjs.HalalCode.GDNewTextObjects2.length = 0;
gdjs.HalalCode.GDfomenuObjects1.length = 0;
gdjs.HalalCode.GDfomenuObjects2.length = 0;
gdjs.HalalCode.GDbgObjects1.length = 0;
gdjs.HalalCode.GDbgObjects2.length = 0;


return;

}

gdjs['HalalCode'] = gdjs.HalalCode;
