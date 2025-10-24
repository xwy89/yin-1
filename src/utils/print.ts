import html2canvas from 'html2canvas';

//入参：el 要打印区域的element对象
export const Print = (element: any) => {
    // 先用html2canvas将页面整个转为一张截图，再打印，防止出现echarts无法打印
    // const dom = document.getElementById(id) as any;
    const dom = element;
    html2canvas(dom, {
        scale: 2,
        width: dom.offsetWidth,
        height: dom.offsetHeight,
    }).then((canvas) => {
        const context = canvas.getContext('2d') as any;
        context.mozImageSmoothingEnabled = false;
        context.webkitImageSmoothingEnabled = false;
        context.msImageSmoothingEnabled = false;
        context.imageSmoothingEnabled = false;
        const src64 = canvas.toDataURL();
        const contentWidth = canvas.width;
        const contentHeight = canvas.height;
        const imgWidth = 800; // 根据纸张宽度设定
        const imgHeight = (800 / contentWidth) * contentHeight;
        const img = new Image();
        const div = document.createElement('div');
        div.appendChild(img);
        img.setAttribute('src', src64);
        img.setAttribute('width', imgWidth as any);
        img.setAttribute('height', imgHeight as any);
        img.setAttribute('id', 'imgs');
        div.setAttribute('id', 'printImg');

        const newWindow = window.open('', '');
        // newWindow.document.body.appendChild(div);
        // newWindow.document.body.innerHTML = (newWindow as any).document.getElementById('printImg').innerHTML;
        newWindow.document.write(div.innerHTML);
        img.onload = () => {
            newWindow.window.print();
            newWindow.window.close();
        // window.location.reload();
        };
    });
} 