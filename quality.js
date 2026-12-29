(()=>{
const device=navigator,saving=Boolean(device.connection&&device.connection.saveData);
const low=saving||(device.deviceMemory||8)<=4||(device.hardwareConcurrency||8)<4;
window.quality={low,saving};
if(low)document.documentElement.classList.add('lite');
})();
