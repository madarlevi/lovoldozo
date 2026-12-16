gdjs.MenuCode = {};
gdjs.MenuCode.localVariables = [];
gdjs.MenuCode.idToCallbackMap = new Map();
gdjs.MenuCode.GDfegyverObjects1= [];
gdjs.MenuCode.GDfegyverObjects2= [];
gdjs.MenuCode.GDPlayObjects1= [];
gdjs.MenuCode.GDPlayObjects2= [];
gdjs.MenuCode.GDbgObjects1= [];
gdjs.MenuCode.GDbgObjects2= [];


gdjs.MenuCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("fegyver"), gdjs.MenuCode.GDfegyverObjects1);
{gdjs.evtTools.camera.setCameraX(runtimeScene, gdjs.evtTools.window.getWindowInnerWidth() / 2, "", 0);
}
{gdjs.evtTools.camera.setCameraY(runtimeScene, gdjs.evtTools.window.getWindowInnerHeight() / 2, "", 0);
}
{for(var i = 0, len = gdjs.MenuCode.GDfegyverObjects1.length ;i < len;++i) {
    gdjs.MenuCode.GDfegyverObjects1[i].setCenterPositionInScene(gdjs.evtTools.window.getWindowInnerWidth() / 2,gdjs.evtTools.window.getWindowInnerHeight() / 2);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Play"), gdjs.MenuCode.GDPlayObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.MenuCode.GDPlayObjects1.length;i<l;++i) {
    if ( gdjs.MenuCode.GDPlayObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.MenuCode.GDPlayObjects1[k] = gdjs.MenuCode.GDPlayObjects1[i];
        ++k;
    }
}
gdjs.MenuCode.GDPlayObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Game", false);
}
}

}


};

gdjs.MenuCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.MenuCode.GDfegyverObjects1.length = 0;
gdjs.MenuCode.GDfegyverObjects2.length = 0;
gdjs.MenuCode.GDPlayObjects1.length = 0;
gdjs.MenuCode.GDPlayObjects2.length = 0;
gdjs.MenuCode.GDbgObjects1.length = 0;
gdjs.MenuCode.GDbgObjects2.length = 0;

gdjs.MenuCode.eventsList0(runtimeScene);
gdjs.MenuCode.GDfegyverObjects1.length = 0;
gdjs.MenuCode.GDfegyverObjects2.length = 0;
gdjs.MenuCode.GDPlayObjects1.length = 0;
gdjs.MenuCode.GDPlayObjects2.length = 0;
gdjs.MenuCode.GDbgObjects1.length = 0;
gdjs.MenuCode.GDbgObjects2.length = 0;


return;

}

gdjs['MenuCode'] = gdjs.MenuCode;
