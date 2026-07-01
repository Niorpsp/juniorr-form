/*
  Component นี้มีหน้าที่แค่แสดงรายการภาพยนตร์

  ไม่รู้ว่า State อยู่ที่ไหน
  ไม่จัดการ Logic การ Submit

  ทำหน้าที่:
  รับข้อมูล -> แสดงผล -> ส่งค่าที่เลือกกลับไป
*/

export default function MovieList({
    movies,
    selectedMovie,
    onChange
  }) {
  
    return (
      <div>
  
        <h2 className="mb-4 font-medium">
          เลือกหนังที่คุณชอบ *
        </h2>
  
  
        {movies.map((movie) => (
  
          <label
            key={movie.title}
            className="
              flex
              gap-3
              mb-5
              cursor-pointer
            "
          >
  
            <input
              type="radio"
              name="movie"
              value={movie.title}
            /*
                checked ใช้ควบคุมว่า
                หนังเรื่องไหนถูกเลือกอยู่

                ถ้าค่าตรงกับ State
                Radio จะถูกเลือก
            */
              checked={selectedMovie === movie.title}
              onChange={onChange}
            />
  
  
            <div>
  
              <p className="font-medium">
                {movie.title} ({movie.year})
              </p>
  
              <p className="text-sm text-gray-500">
                Director: {movie.director}
              </p>
  
            </div>
  
          </label>
  
        ))}
  
      </div>
    );
  }