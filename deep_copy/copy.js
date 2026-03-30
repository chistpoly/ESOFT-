function deepClone(obj, clonedObjects = new WeakMap()) {
    if (clonedObjects.has(obj)) {
      return clonedObjects.get(obj);
    }
  
    if (obj === null || typeof obj !== 'object' && typeof obj !== 'function') {
      return obj;
    }
  
    let clone;
  
    if (obj instanceof Date) {
      clone = new Date(obj.getTime());
    } else if (obj instanceof Array) {
      clone = [];
      clonedObjects.set(obj, clone);
      for (let i = 0; i < obj.length; i++) {
        clone[i] = deepClone(obj[i], clonedObjects);
      }
    } else if (obj instanceof Map) {
      clone = new Map();
      clonedObjects.set(obj, clone);
      for (let [key, value] of obj) {
        clone.set(deepClone(key, clonedObjects), deepClone(value, clonedObjects));
      }
    } else if (obj instanceof Set) {
      clone = new Set();
      clonedObjects.set(obj, clone);
      for (let value of obj) {
        clone.add(deepClone(value, clonedObjects));
      }
    } else if (typeof obj === 'function') {
      clone = obj;
      clonedObjects.set(obj, clone);
    } else {
      clone = Object.create(Object.getPrototypeOf(obj));
      clonedObjects.set(obj, clone);
  
      const propNames = Object.getOwnPropertyNames(obj);
      for (let prop of propNames) {
        const descriptor = Object.getOwnPropertyDescriptor(obj, prop);
        if (descriptor) {
          const clonedValue = deepClone(descriptor.value, clonedObjects);
          const clonedDescriptor = {
            value: clonedValue,
            writable: descriptor.writable,
            enumerable: descriptor.enumerable,
            configurable: descriptor.configurable,
          };
          Object.defineProperty(clone, prop, clonedDescriptor);
        }
      }
  
      const symbols = Object.getOwnPropertySymbols(obj);
      for (let sym of symbols) {
        const descriptor = Object.getOwnPropertyDescriptor(obj, sym);
        if (descriptor) {
          const clonedValue = deepClone(descriptor.value, clonedObjects);
          const clonedDescriptor = {
            value: clonedValue,
            writable: descriptor.writable,
            enumerable: descriptor.enumerable,
            configurable: descriptor.configurable,
          };
          Object.defineProperty(clone, sym, clonedDescriptor);
        }
      }
    }
  
    return clone;
  }
  
  // Тест
  const original = {
    a: 1,
    b: [2, 3, { d: 4 }],
    c: new Date(),
    d: new Map([['key', 'value']]),
    e: new Set([1, 2, 3]),
    f: function() { return 'hello'; },
    [Symbol('sym')]: 'symbol value',
    circular: null,
  };
  original.circular = original; // Циклическая ссылка
  
  const copied = deepClone(original);
  
  // Проверка независимости
  copied.a = 99;
  copied.b[2].d = 888;
  console.log(original.a); // Все еще 1
  console.log(original.b[2].d); // Все еще 4
  console.log(copied.a === 99 && copied.b[2].d === 888); // true
  
  // Циклическая ссылка сохранена
  console.log(copied.circular === copied); // true
  