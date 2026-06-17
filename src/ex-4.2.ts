function processData(data: unknown): string {
  if (typeof data === "string") {
    return data.toUpperCase();
  } 
  
  if (typeof data === "number") {
    return "Not a string";
  }
  return "Not a string";
}

console.log(processData("hello")); // ควรได้ "HELLO"
console.log(processData(123)); // ควรได้ "Not a string"

// Error ที่เจอคือ
// ชนิดข้อมูลแบบ unknown เป็นการบอก TypeScript ว่าตอนนี้ยังไม่รู้ว่า data มีชนิดข้อมูลเป็นอะไรระบบจึงป้องกันความผิดพลาดโดยการไม่อนุญาตให้เรียกใช้ Method ใดๆ