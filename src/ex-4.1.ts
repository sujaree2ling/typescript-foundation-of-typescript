type User = {
  id: string;
  name: string;
  age?: number;
};

function isAdult(user: User): boolean {
  return (user.age ?? 0) >= 18;
}

const result = isAdult({ id: "u01", name: "John" });
console.log(result); // ควรได้ false

// Error ที่เจอคือ
//TypeScript มองว่าค่าของ user.age สามารถเป็นไปได้ทั้ง number หรือ undefined การนำค่าที่อาจเป็น undefined ไปเปรียบเทียบทางคณิตศาสตร์ (>= 18) ทันทีจึงทำให้เกิด Error
