"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const ConcreteCreators_1 = require("../factory/factoryMethod/ConcreteCreators");
const CivilianFactory_1 = require("../factory/abstractFactory/CivilianFactory");
const MilitaryFactory_1 = require("../factory/abstractFactory/MilitaryFactory");
const weaponBuilder_1 = require("../builder/weaponBuilder");
const Inventory_1 = require("../domain/inventory/Inventory");
const AmmoClipPool_1 = require("../domain/inventory/AmmoClipPool");
const prototype_1 = require("../prototype/prototype");
// Factory Method
const pistol = new ConcreteCreators_1.PistolCreator().orderWeapon('Custom 9mm');
const rifle = new ConcreteCreators_1.RifleCreator().orderWeapon('Custom AR');
console.log(pistol.describe());
console.log(rifle.describe());
// Abstract Factory
const civFact = new CivilianFactory_1.CivilianFactory();
const civWeapon = civFact.createWeapon();
const civHelmet = civFact.createHelmet();
console.log('civilian set:', civWeapon.describe(), civHelmet.describe());
const milFact = new MilitaryFactory_1.MilitaryFactory();
console.log('military set:', milFact.createWeapon().describe(), milFact.createHelmet().describe());
// Builder
const builder = new weaponBuilder_1.WeaponBuilder();
const custom = builder.setName('Freedom Carbine').setType('rifle').setDamage(52).addAttachment('Scope').addAttachment('Grip').build();
console.log('built custom:', custom.describe());
// Prototype
const copy = (0, prototype_1.duplicateWeapon)(custom);
console.log('copy:', copy.describe());
// Singleton Inventory
const inv = Inventory_1.Inventory.getInstance();
inv.add(custom);
inv.add(copy);
console.log('inventory contains', inv.list().map(i => i.describe()));
// Object Pool
const pool = new AmmoClipPool_1.AmmoClipPool(3, 30);
const clip1 = pool.acquire();
console.log('acquired clip1', !!clip1);
const clip2 = pool.acquire();
const clip3 = pool.acquire();
const clip4 = pool.acquire(); // null expected
console.log('pool exhausted?', clip4 === null);
if (clip1)
    pool.release(clip1);
const clip5 = pool.acquire();
console.log('re-acquired after release?', !!clip5);
