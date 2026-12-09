import obj2gltf from 'obj2gltf';
import fs from 'fs';
const C = '/home/claude/psx/cars/';
const list = [['Car 01/Car.obj','car1'],['Car 02/Car2.obj','car2'],['Car 03/Car3.obj','car3'],['Car 04/Car4.obj','car4'],['Car 05/Car5.obj','car5'],['Car 05/Car5_Police.obj','police'],['Car 05/Car5_Taxi.obj','taxi'],['Car 06/Car6.obj','car6'],['Car 07/Car7.obj','car7'],['Car 08/Car8.obj','car8'],['Wheel/Wheel.obj','wheel']];
for (const [f, n] of list) {
  const glb = await obj2gltf(C + f, { binary: true });
  fs.writeFileSync(`/home/claude/psx/glb/${n}.glb`, glb);
  console.log(n, glb.length);
}
