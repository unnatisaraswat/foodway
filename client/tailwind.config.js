export default {
  content: ['./index.html','./src/**/*.{js,jsx}'],
  theme: { extend: {
    colors: { ivory:'#FBF7F0', charcoal:'#1C1917', tomato:{DEFAULT:'#E23E22',dark:'#B92C15',light:'#F26B4F'}, sage:{DEFAULT:'#7C9A80',light:'#A8C0AC',dark:'#5F7A64'}, cream:'#F5EDE1' },
    fontFamily: { display:['"Playfair Display"','Georgia','serif'], sans:['Inter','system-ui','sans-serif'] },
    boxShadow: { soft:'0 10px 30px -18px rgba(28,25,23,.35)', card:'0 18px 45px -28px rgba(28,25,23,.45)' },
    borderRadius: { '4xl':'2rem' }
  }},
  plugins: []
}
