/*
  Component นี้สร้าง Input กลาง

  ใช้กับ:
  - ชื่อ
  - Email

  เพื่อไม่ต้องเขียน Input ซ้ำ
*/


export default function TextField({

    label,
    name,
    type = "text",
    value,
    placeholder,
    onChange,
  
  }) {
  
    return (
  
      <div className="mb-5">
        <label className="block mb-2 font-medium">
          {label}
  
        </label>

        <input
  
          type={type}
          name={name}
          value={value}
          placeholder={placeholder}
          onChange={onChange}
          className="
            w-full
            rounded-lg
            border
            px-4
            py-3
          "
        />
      </div>
  
    );
  
  }