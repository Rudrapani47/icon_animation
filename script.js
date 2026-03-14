const bodyEle = document.querySelector("body")
bodyEle.addEventListener("mousemove", (e) => {
    const xcord = e.offsetX
    const ycord = e.offsetY

    // console.log(xcord)
    // console.log(ycord)
    const spanele = document.createElement("span")
    bodyEle.appendChild(spanele)
})