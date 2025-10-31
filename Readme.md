# Laboratory Work #1 — Creational Design Patterns

**Course:** TMPS (Principles of Object-Oriented Programming & Creational Design Patterns)  
**Student:** Ilico Artemie  
**Group:** FAF-231

---

## 📋 Table of Contents

1. [Introduction](#introduction)
2. [Objectives](#objectives)
3. [Theoretical Background](#theoretical-background)
4. [Project Structure](#project-structure)
5. [Implementation Details](#implementation-details)
   - [Factory Method Pattern](#1-factory-method-pattern)
   - [Abstract Factory Pattern](#2-abstract-factory-pattern)
   - [Builder Pattern](#3-builder-pattern)
   - [Prototype Pattern](#4-prototype-pattern)
   - [Singleton Pattern](#5-singleton-pattern)
   - [Object Pool Pattern](#6-object-pool-pattern)
6. [Code Examples](#code-examples)
7. [Results and Testing](#results-and-testing)
8. [Conclusions](#conclusions)
9. [References](#references)

---

## Introduction

This laboratory work focuses on implementing and demonstrating Creational Design Patterns in a weapon inventory management system. The project simulates a gun shop environment where various weapons, helmets, and ammunition clips are created, managed, and tracked using industry-standard design patterns.

Creational design patterns abstract the instantiation process, making systems independent of how objects are created, composed, and represented. This laboratory explores six fundamental creational patterns through a practical TypeScript implementation.

---

## Objectives

The main objectives of this laboratory work are:

1. **Implement all major Creational Design Patterns:**
   - Factory Method
   - Abstract Factory
   - Builder
   - Prototype
   - Singleton
   - Object Pool

2. **Demonstrate practical usage** of each pattern in a cohesive application domain

3. **Create a maintainable and extensible codebase** that showcases pattern interactions

4. **Validate implementations** through comprehensive testing and output verification

---

## Theoretical Background

### Creational Design Patterns

Creational patterns deal with object creation mechanisms, trying to create objects in a manner suitable to the situation. The basic form of object creation could result in design problems or added complexity. Creational patterns solve this by controlling the object creation process.

**Key patterns covered:**

- **Factory Method:** Defines an interface for creating objects but lets subclasses decide which class to instantiate
- **Abstract Factory:** Provides an interface for creating families of related objects without specifying concrete classes
- **Builder:** Separates complex object construction from its representation
- **Prototype:** Creates new objects by copying existing instances
- **Singleton:** Ensures a class has only one instance with global access
- **Object Pool:** Manages reusable object instances to improve performance

---

## Project Structure

```
project/
│
├── builder/
│   └── weaponBuilder.ts          # Builder pattern implementation
│
├── client/
│   └── app.ts                    # Main application demonstrating all patterns
│
├── domain/
│   ├── inventory/
│   │   ├── AmmoClipPool.ts       # Object Pool pattern
│   │   └── Inventory.ts          # Singleton pattern
│   │
│   └── models/
│       ├── Helmet.ts             # Domain model
│       └── Weapon.ts             # Domain model with Prototype
│
├── factory/
│   ├── abstractFactory/
│   │   ├── CivilianFactory.ts    # Concrete Abstract Factory
│   │   ├── IGunShopFactory.ts    # Abstract Factory interface
│   │   └── MilitaryFactory.ts    # Concrete Abstract Factory
│   │
│   └── factoryMethod/
│       ├── ConcreteCreators.ts   # Concrete Factory Method creators
│       └── WeaponCreator.ts      # Abstract creator
│
├── prototype/
│   └── prototype.ts              # Prototype helper function
│
└── utils/
    └── id.ts                     # Utility functions
```

---

## Implementation Details

### 1. Factory Method Pattern

**Purpose:** Define an interface for creating weapons while allowing subclasses to determine the specific weapon type.

**Implementation:**

The pattern consists of an abstract creator class `WeaponCreator` and three concrete creators:

```typescript
// Abstract Creator
export abstract class WeaponCreator {
  abstract createWeapon(...args: any[]): Weapon;
  
  orderWeapon(...args: any[]): Weapon {
    const w = this.createWeapon(...args);
    return w;
  }
}

// Concrete Creators
export class PistolCreator extends WeaponCreator {
  createWeapon(name = '9mm Pistol') {
    return new Weapon(name, 'pistol', 25, 1.2);
  }
}

export class RifleCreator extends WeaponCreator {
  createWeapon(name = 'Assault Rifle') {
    return new Weapon(name, 'rifle', 40, 3.5);
  }
}

export class KnifeCreator extends WeaponCreator {
  createWeapon(name = 'Combat Knife') {
    return new Weapon(name, 'knife', 15, 0.5);
  }
}
```

**Benefits:**
- Eliminates tight coupling between creator and concrete products
- Single Responsibility Principle: creation logic separated from business logic
- Open/Closed Principle: new weapon types can be added without modifying existing code

**Usage Example:**
```typescript
const pistol = new PistolCreator().orderWeapon('Custom 9mm');
const rifle = new RifleCreator().orderWeapon('Custom AR');
```

---

### 2. Abstract Factory Pattern

**Purpose:** Provide an interface for creating families of related objects (weapons and helmets) without specifying their concrete classes.

**Implementation:**

```typescript
// Abstract Factory Interface
export interface IGunShopFactory {
  createWeapon(): Weapon;
  createHelmet(): Helmet;
}

// Concrete Factory - Civilian
export class CivilianFactory implements IGunShopFactory {
  createWeapon(): Weapon {
    return new Weapon('Civilian Pistol', 'pistol', 20, 1.1);
  }
  
  createHelmet(): Helmet {
    return new Helmet('Light Helmet', 5, 0.8);
  }
}

// Concrete Factory - Military
export class MilitaryFactory implements IGunShopFactory {
  createWeapon(): Weapon {
    return new Weapon('Battle Rifle', 'rifle', 45, 4.0);
  }
  
  createHelmet(): Helmet {
    return new Helmet('Ballistic Helmet', 20, 1.8);
  }
}
```

**Benefits:**
- Ensures product families are compatible (civilian gear vs military gear)
- Isolates concrete classes from client code
- Easy to swap entire product families
- Promotes consistency among products

**Usage Example:**
```typescript
const civFact = new CivilianFactory();
const civWeapon = civFact.createWeapon();
const civHelmet = civFact.createHelmet();

const milFact = new MilitaryFactory();
const milWeapon = milFact.createWeapon();
const milHelmet = milFact.createHelmet();
```

---

### 3. Builder Pattern

**Purpose:** Construct complex weapon objects step-by-step, allowing the same construction process to create different representations.

**Implementation:**

```typescript
export class WeaponBuilder {
  private name = 'Unnamed';
  private type: 'pistol' | 'rifle' | 'knife' = 'pistol';
  private damage = 10;
  private weight = 1.0;
  private attachments: string[] = [];

  setName(name: string) { 
    this.name = name; 
    return this; 
  }
  
  setType(type: 'pistol' | 'rifle' | 'knife') { 
    this.type = type; 
    return this; 
  }
  
  setDamage(d: number) { 
    this.damage = d; 
    return this; 
  }
  
  setWeight(w: number) { 
    this.weight = w; 
    return this; 
  }
  
  addAttachment(a: string) { 
    this.attachments.push(a); 
    return this; 
  }

  build(): Weapon {
    return new Weapon(
      this.name, 
      this.type, 
      this.damage, 
      this.weight, 
      [...this.attachments]
    );
  }
}
```

**Benefits:**
- Fluent interface for readable code
- Step-by-step construction of complex objects
- Same construction code can produce different representations
- Isolates complex construction code from business logic

**Usage Example:**
```typescript
const builder = new WeaponBuilder();
const custom = builder
  .setName('Freedom Carbine')
  .setType('rifle')
  .setDamage(52)
  .addAttachment('Scope')
  .addAttachment('Grip')
  .build();
```

---

### 4. Prototype Pattern

**Purpose:** Create new weapon objects by copying existing instances rather than creating from scratch.

**Implementation:**

```typescript
// Cloneable Interface
export interface ICloneable<T> {
  clone(): T;
}

// Weapon with Prototype
export class Weapon implements ICloneable<Weapon> {
  public id: string;
  
  constructor(
    public name: string,
    public type: WeaponType,
    public damage: number,
    public weight: number,
    public attachments: string[] = []
  ) {
    this.id = Math.random().toString(36).slice(2, 9);
  }

  clone(): Weapon {
    return new Weapon(
      this.name + ' (copy)', 
      this.type, 
      this.damage, 
      this.weight, 
      [...this.attachments]
    );
  }
  
  describe(): string {
    return `${this.name} (${this.type}) — dmg:${this.damage} w:${this.weight} atts:[${this.attachments.join(',')}]`;
  }
}

// Helper function
export function duplicateWeapon(original: Weapon): Weapon {
  return original.clone();
}
```

**Benefits:**
- Avoids expensive initialization when creating similar objects
- Reduces subclassing needed for object creation
- Dynamic addition and removal of objects at runtime
- Specifying new objects by varying values

**Usage Example:**
```typescript
const original = builder.setName('Freedom Carbine').build();
const copy = duplicateWeapon(original);
// copy has same stats but different ID and "(copy)" suffix
```

---

### 5. Singleton Pattern

**Purpose:** Ensure the `Inventory` class has only one instance throughout the application lifetime and provide global access to it.

**Implementation:**

```typescript
export class Inventory {
  private static _instance: Inventory | null = null;
  private items: Map<string, Weapon> = new Map();

  private constructor() {}

  static getInstance(): Inventory {
    if (!Inventory._instance) {
      Inventory._instance = new Inventory();
    }
    return Inventory._instance;
  }

  add(w: Weapon) {
    this.items.set(w.id, w);
  }

  remove(id: string) {
    this.items.delete(id);
  }

  list(): Weapon[] {
    return Array.from(this.items.values());
  }
}
```

**Benefits:**
- Controlled access to single instance
- Reduced namespace pollution
- Permits refinement of operations and representation
- Lazy initialization

**Usage Example:**
```typescript
const inv = Inventory.getInstance();
inv.add(weapon1);
inv.add(weapon2);

// Anywhere else in the code
const sameInv = Inventory.getInstance(); // Returns same instance
console.log(sameInv.list()); // Contains both weapons
```

---

### 6. Object Pool Pattern

**Purpose:** Manage a pool of reusable `AmmoClip` objects to avoid expensive creation/destruction cycles.

**Implementation:**

```typescript
export class AmmoClip {
  public inUse = false;
  
  constructor(
    public capacity = 30, 
    public rounds = 30
  ) {}

  reload() {
    this.rounds = this.capacity;
  }
}

export class AmmoClipPool {
  private pool: AmmoClip[] = [];

  constructor(private size = 5, private capacity = 30) {
    for (let i = 0; i < size; i++) {
      this.pool.push(new AmmoClip(capacity));
    }
  }

  acquire(): AmmoClip | null {
    const clip = this.pool.find(c => !c.inUse);
    if (!clip) return null;
    
    clip.inUse = true;
    return clip;
  }

  release(clip: AmmoClip) {
    clip.reload();
    clip.inUse = false;
  }
}
```

**Benefits:**
- Improved performance by reusing objects
- Reduced memory allocation overhead
- Predictable memory usage
- Resource management for expensive objects

**Usage Example:**
```typescript
const pool = new AmmoClipPool(3, 30);

const clip1 = pool.acquire(); // Gets first available clip
const clip2 = pool.acquire(); // Gets second clip
const clip3 = pool.acquire(); // Gets third clip
const clip4 = pool.acquire(); // Returns null (pool exhausted)

pool.release(clip1); // Returns clip to pool
const clip5 = pool.acquire(); // Reuses released clip
```

---

## Code Examples

### Complete Application Flow

```typescript
// app.ts - Demonstrating all patterns

// 1. Factory Method
const pistol = new PistolCreator().orderWeapon('Custom 9mm');
const rifle = new RifleCreator().orderWeapon('Custom AR');

// 2. Abstract Factory
const civFact = new CivilianFactory();
const civWeapon = civFact.createWeapon();
const civHelmet = civFact.createHelmet();

const milFact = new MilitaryFactory();
const milWeapon = milFact.createWeapon();
const milHelmet = milFact.createHelmet();

// 3. Builder
const builder = new WeaponBuilder();
const custom = builder
  .setName('Freedom Carbine')
  .setType('rifle')
  .setDamage(52)
  .addAttachment('Scope')
  .addAttachment('Grip')
  .build();

// 4. Prototype
const copy = duplicateWeapon(custom);

// 5. Singleton
const inv = Inventory.getInstance();
inv.add(custom);
inv.add(copy);
console.log('inventory contains', inv.list().map(i => i.describe()));

// 6. Object Pool
const pool = new AmmoClipPool(3, 30);
const clip1 = pool.acquire();
const clip2 = pool.acquire();
const clip3 = pool.acquire();
const clip4 = pool.acquire(); // null - pool exhausted

pool.release(clip1);
const clip5 = pool.acquire(); // reuses released clip
```

---

## Results and Testing

### Program Output

```
Custom 9mm (pistol) — dmg:25 w:1.2 atts:[]
Custom AR (rifle) — dmg:40 w:3.5 atts:[]

civilian set: Civilian Pistol (pistol) — dmg:20 w:1.1 atts:[] 
Light Helmet — def:5 w:0.8

military set: Battle Rifle (rifle) — dmg:45 w:4.0 atts:[] 
Ballistic Helmet — def:20 w:1.8

built custom: Freedom Carbine (rifle) — dmg:52 w:1 atts:[Scope,Grip]

copy: Freedom Carbine (copy) (rifle) — dmg:52 w:1 atts:[Scope,Grip]

inventory contains [
  'Freedom Carbine (rifle) — dmg:52 w:1 atts:[Scope,Grip]',
  'Freedom Carbine (copy) (rifle) — dmg:52 w:1 atts:[Scope,Grip]'
]

acquired clip1 true
pool exhausted? true
re-acquired after release? true
```

### Verification

**Factory Method:** Different weapon types created through specialized creators  
**Abstract Factory:** Consistent product families (civilian/military) generated  
**Builder:** Complex weapon with multiple attachments constructed fluently  
**Prototype:** Weapon successfully cloned with independent identity  
**Singleton:** Single inventory instance maintains all weapons  
**Object Pool:** Clip reuse working correctly, pool exhaustion handled  

---

## Conclusions

This laboratory work successfully demonstrates the implementation and practical application of six fundamental Creational Design Patterns in a weapon inventory management system. Each pattern addresses specific object creation challenges:

**Key Achievements:**

1. **Factory Method** provides extensible weapon creation without coupling to concrete classes
2. **Abstract Factory** ensures consistency across related product families
3. **Builder** enables fluent, step-by-step construction of complex objects
4. **Prototype** allows efficient object duplication without expensive initialization
5. **Singleton** guarantees single inventory instance with global access
6. **Object Pool** optimizes resource management through object reuse

**Learning Outcomes:**

- Deep understanding of when and why to apply each creational pattern
- Practical experience with TypeScript/JavaScript pattern implementation
- Recognition of pattern trade-offs and appropriate use cases
- Improved code maintainability through separation of concerns
- Enhanced ability to design flexible, extensible systems

**Real-World Applications:**

These patterns are widely used in:
- Game development (object pooling for bullets, enemies)
- UI frameworks (singleton services, factory components)
- Database connections (pool pattern)
- Configuration management (singleton pattern)
- Document builders (builder pattern)

The implementation demonstrates that design patterns are not abstract concepts but practical tools that solve real problems in software development. By mastering creational patterns, developers can write more maintainable, testable, and scalable code.

---

## References

1. Gamma, E., Helm, R., Johnson, R., & Vlissides, J. (1994). *Design Patterns: Elements of Reusable Object-Oriented Software*. Addison-Wesley.

2. Freeman, E., & Freeman, E. (2004). *Head First Design Patterns*. O'Reilly Media.

3. Refactoring Guru. (2024). *Design Patterns*. Retrieved from https://refactoring.guru/design-patterns

4. TypeScript Documentation. (2024). *TypeScript Handbook*. Retrieved from https://www.typescriptlang.org/docs/

5. Martin, R. C. (2017). *Clean Architecture: A Craftsman's Guide to Software Structure and Design*. Prentice Hall.
