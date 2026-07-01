/*
  Component นี้แสดงผลลัพธ์หลังส่ง Form สำเร็จ

  รับข้อมูลจาก App ผ่าน Props

  ไม่มี Logic การแก้ไขข้อมูล
*/


export default function Summary({
    data,
    onReset
  }) {
  
    return (
  
      <div
        className="
          w-full
          max-w-md
          rounded-xl
          bg-white
          p-6
          shadow-lg
        "
      >
  
        <h1 className="mb-5 text-xl font-bold">
          สรุปข้อมูล
        </h1>
  
  
        <p>
          <b>ชื่อ:</b> {data.name}
        </p>
  
  
        <p>
          <b>อีเมล:</b> {data.email}
        </p>
  
  
        <p>
          <b>ภาพยนตร์:</b> {data.movie}
        </p>
  
  
        <p>
          <b>ความคิดเห็น:</b> {data.comment || "-"}
        </p>
  
  
  
        <button
          onClick={onReset}
          className="
            mt-6
            rounded-lg
            bg-purple-700
            px-5
            py-2
            text-white
          "
        >
          ทำแบบสำรวจใหม่
        </button>
  
  
      </div>
  
    );
  }