/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Tông nền chính: Xanh Navy Đậm
        'arc-navy': {
          // Màu nền cực đậm (tương đương bg-arc-navy-950/navy)
          '950': '#0C0A1D', 
          // Nền cho các Panel/Card (nhạt hơn một chút)
          '900': '#1A1733', 
          // Màu chữ phụ/tối
          '500': '#7D7A9E', 
          // Màu chữ chính/sáng
          '100': '#EAEAF5', 
        },
        
        // Màu điểm nhấn chính: Tím Sáng (Vibrant Purple)
        'arc-purple': {
          'DEFAULT': '#b05cffff', // Màu chính cho button và text
          '700': '#b868ffff',
          '500': '#A855F7',
          '400': '#C084FC',
        },

        // Màu Xanh Dương cho các khối phụ (tương tự như trang chủ Arc)
        'arc-blue': {
          '600': '#2563EB',
          '400': '#60A5FA',
        },
        
        // Màu trạng thái giữ nguyên như Emerald (Xanh lá) và Red (Đỏ)
      },
    },
  },
  plugins: [],
}