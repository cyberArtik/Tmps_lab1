import { PistolCreator, RifleCreator, KnifeCreator } from '../factory/factoryMethod/ConcreteCreators';
import { CivilianFactory } from '../factory/abstractFactory/CivilianFactory';
import { MilitaryFactory } from '../factory/abstractFactory/MilitaryFactory';
import { WeaponBuilder } from '../builder/weaponBuilder';
import { Inventory } from '../domain/inventory/Inventory';
import { AmmoClipPool } from '../domain/inventory/AmmoClipPool';
import { duplicateWeapon } from '../prototype/prototype';


// Factory Method
const pistol = new PistolCreator().orderWeapon('Custom 9mm');
const rifle = new RifleCreator().orderWeapon('Custom AR');
console.log(pistol.describe());
console.log(rifle.describe());


// Abstract Factory
const civFact = new CivilianFactory();
const civWeapon = civFact.createWeapon();
const civHelmet = civFact.createHelmet();
console.log('civilian set:', civWeapon.describe(), civHelmet.describe());


const milFact = new MilitaryFactory();
console.log('military set:', milFact.createWeapon().describe(), milFact.createHelmet().describe());


// Builder
const builder = new WeaponBuilder();
const custom = builder.setName('Freedom Carbine').setType('rifle').setDamage(52).addAttachment('Scope').addAttachment('Grip').build();
console.log('built custom:', custom.describe());


// Prototype
const copy = duplicateWeapon(custom);
console.log('copy:', copy.describe());


// Singleton Inventory
const inv = Inventory.getInstance();
inv.add(custom);
inv.add(copy);
console.log('inventory contains', inv.list().map(i => i.describe()));


// Object Pool
const pool = new AmmoClipPool(3, 30);
const clip1 = pool.acquire();
console.log('acquired clip1', !!clip1);
const clip2 = pool.acquire();
const clip3 = pool.acquire();
const clip4 = pool.acquire(); // null expected
console.log('pool exhausted?', clip4 === null);


if (clip1) pool.release(clip1);
const clip5 = pool.acquire();
console.log('re-acquired after release?', !!clip5);