/* global jQuery */
/*eslint-disable*/

'use strict';
console.log("引入文件了")
// API Url
var apiUrl = 'http://localhost:8089/PPSignSDK/';
// var apiUrl = 'http://localhost:8000/PPSignSDK/';

// initialize device web api
var initUrl = apiUrl + 'InitialDevice?id=2&width=580&height=380';
var initL500Url = apiUrl + 'InitialDevice?id=5&width=580&height=380';
var initLC700Url = apiUrl + 'InitialDevice?id=3&width=580&height=380';

// uninitialize device web api
var uninitUrl = apiUrl + 'UninitialDevice?id=2';
var uninitL500Url = apiUrl + 'UninitialDevice?id=5';
var uninitLC700Url = apiUrl + 'UninitialDevice?id=3';

// get ink web api
var getInkUrl = apiUrl + 'GetInks';
// clear ink api
var clrInkUrl = apiUrl + 'Clear';
// GetDeviceConfirmOrCancelKeyStatus
var confirmStatusUrl = apiUrl + 'GetDeviceConfirmOrCancelKeyStatus';
// get save drawing api
var savedrawUrl = apiUrl + 'SaveDrawingImage?';

var canvas;
var context;

var isPolling = false;
var LastSignatureBase64Data;
var isL500Connected = false;
var isLC700Connected = false;

// initialize device
function initDevice() {
    console.log('初始化')

    //清除
    LastSignatureBase64Data = null;

    $.ajax({
        url: initUrl,
        type: 'GET',
        cache: false
    }).done(function (response) {
        if (response === true) {
            isPolling = true;

            getInk();
            getStatus();

            $('.init').removeAttr('disabled');
            $('#initBtn').attr('disabled', 'disabled');
        } else {
            initL500Device();
        }
    }).fail(function (jqXHR, textStatus, errorThrown) {
//        alert('Connection fail(' + jqXHR.status + ')!');
        alert('未检测到[蒙恬电子签名板驱动程序],请开启修复工具,进行修复 !');
    });
}

function initL500Device() {
    $.ajax({
        url: initL500Url,
        type: 'GET',
        cache: false
    }).done(function (response) {
        if (response === true) {
            isPolling = true;
            isL500Connected = true;

            getInk();
            getStatus();

            $('.init').removeAttr('disabled');
            $('#initBtn').attr('disabled', 'disabled');
        } else {
            initLC700Device();
        }
    }).fail(function (jqXHR, textStatus, errorThrown) {
//        alert('Connection fail(' + jqXHR.status + ')!');
        alert('未检测到[蒙恬电子签名板驱动程序],请开启修复工具,进行修复 !');
    });
}

function initLC700Device() {
    $.ajax({
        url: initLC700Url,
        type: 'GET',
        cache: false
    }).done(function (response) {
        if (response === true) {
            isPolling = true;
            isLC700Connected = true;

            getInk();
            getStatus();

            $('.init').removeAttr('disabled');
            $('#initBtn').attr('disabled', 'disabled');
        } else {
            alert('未检测到蒙恬电子签名设备请更换USB孔接入或者重新拔插连接线 !');
        }
    }).fail(function (jqXHR, textStatus, errorThrown) {
//        alert('Connection fail(' + jqXHR.status + ')!');
        alert('未检测到[蒙恬电子签名板驱动程序],请开启修复工具,进行修复 !');
    });
}

// uninitialize device
function uninitDevice() {
    console.log('关闭设备')
    isPolling = false;
    var uninitDeviceUrl = uninitUrl;

    if (isL500Connected === true) {
        uninitDeviceUrl = uninitL500Url;
    } else if (isLC700Connected === true) {
        uninitDeviceUrl = uninitLC700Url;
    }

    $.ajax({
        url: uninitDeviceUrl,
        type: 'GET',
        cache: false
    }).done(function (response) {
        if (response === true) {

            var canvas = document.getElementById('ppCanvas');
            context&&context.clearRect(0, 0, canvas.width, canvas.height);
            //清除
            LastSignatureBase64Data = null;

            $('.init').attr('disabled', 'disabled');
            $('#initBtn').removeAttr('disabled');
        };
    });

    isL500Connected = false;
    isLC700Connected = false;
}

// initialize canvas and setup context
window.onload = function () {
    canvas = document.getElementById('ppCanvas');

    if (canvas.getContext) {
        context = canvas.getContext('2d');
    }
};

window.onbeforeunload = function (e) {
    if (isPolling) {
        uninitDevice();
        var milliseconds = 1000;
        var start = new Date().getTime();

        while (true) {
            if (new Date().getTime() - start > milliseconds) {
                break;
            }
        }
    }
};

function getStatus() {
    // 用polling的方式向self-host發送request取得簽名板按鈕status
    (function poll() {
        var timeId = setTimeout(function () {

            clearTimeout(timeId);

            // 取得狀態
            if (isPolling) {
                $.ajax({
                    url: confirmStatusUrl,
                    type: 'GET',
                    cache: false
                }).done(function (result) {
                    if (result == '1') {
                        console.log("点击确定？")
                        //去刷新签字触发页面
                        // var ref = window.open(window.location.href, 'writingBoard');
                        window.postMessage({
                            writeBase64: LastSignatureBase64Data
                        }, '*' );


                        // var canvas = document.getElementById('ppCanvas');
                        // let dataURL = canvas.toDataURL('image/png')
                        // console.log('dataURL', dataURL)
                        // var img = document.createElement("img")
                        // img.src = dataURL
                        // document.body.appendChild(img)
                        // let a = document.createElement("a")
                        // a.href = dataURL
                        // a.download = "myImage.png"
                        // document.body.appendChild(a)
                        // a.click()
						// context.clearRect(0, 0, canvas.width, canvas.height);
                        // saveDrawing();
                    } else if (result == '0') {
                        clearInk();
                    }
                }).fail(function () {
                    console.log('Fail to get confirmed status!');
                }).always(function () {
                    if (isPolling) {
                        poll();
                    } else {}
                });
            }
        }, 500);
    })();
};

function getInk() {
    // 用polling的方式向self-host發送request取得簽名板畫面(base64格式)
    (function poll() {
        var timeId = setTimeout(function () {

            clearTimeout(timeId);

            if (isPolling) {
                $.ajax({
                    url: getInkUrl,
                    type: 'GET',
                    cache: false
                }).done(function (data) {
                    var dataInfos = JSON.parse(data);

                    dataInfos.forEach(function (value) {
                        if (value.EventType === 0) {
                            drawImage(value.Image);
                            LastSignatureBase64Data = value.Image;
                        }
                    });
                }).always(function () {
                    if (isPolling) {
                        poll();
                    } else {}
                });
            }
        }, 50);
    })();
};

function drawImage(base64) {
    var dataUrl = 'data:image/png;base64,';

    dataUrl = dataUrl + base64;

    // 在image中載入圖檔，再畫到canvas呈現
    var img = new Image();

    img.addEventListener('load', function () {
        context && context.drawImage(this, 0, 0, canvas.width, canvas.height);
    }, false);

    img.src = dataUrl;
};

// clear Ink
function clearInk() {
    console.log('清除')

    $.ajax({
        url: clrInkUrl,
        type: 'GET',
        cache: false,
        success: function success() {
            var canvas = document.getElementById('ppCanvas');
            context.clearRect(0, 0, canvas.width, canvas.height);
            //清除
            LastSignatureBase64Data = null;
        }
    });
};

// save drawing images
function saveDrawing() {
    var getsdType = '2';    // jpeg type...
    var getsdDpi = '0';     // 150 dpi...
    var localPath = 'DrawImage_' + generateString(5);
    var sdT = '.JPG', sdD = 150;
    console.log('保存图片')
    $.ajax({
        url: savedrawUrl + 'type=' + getsdType + '&dpi=' + getsdDpi + '&path=' + localPath + sdT,
        type: 'GET',
        cache: false
    }).done(function (resp) {
        console.log(resp)
        clearInk();
        if (Boolean(parseInt(resp))) {
            console.log(11111)
            alert('Save file ' + localPath + ' failed' + ', result=' + resp);
        } else {
            if (navigator.userAgent.indexOf("WOW64") != -1 || navigator.userAgent.indexOf("Win64") != -1) {
               console.log(22222)
                alert('File：' + resp + ' saved\nDpi：' + sdD);
            } else {
                console.log(33333)
                alert('File：' + resp + ' saved\nDpi：' + sdD);
            }
        }
    });
};

// Generate random number
function generateString(length) {
    var text = "";
    var possible = "0123456789";

    for (var i = 0; i < length; i++) {
        text += possible.charAt(Math.floor(Math.random() * possible.length));
    }return text;
}
