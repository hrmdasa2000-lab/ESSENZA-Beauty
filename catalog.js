const groups=[
['Lips|لب',[4,1,2,3,5,6],'Rose Tint,Lip Gloss,Coral Duo,Electric Pink,Nude Gloss,Jelly Balm','تینت رز,برق لب,ست مرجانی,صورتی نئونی,گلاس نود,بالم ژله‌ای'],
['Eyes|چشم',[111,101,110,107,103,100],'Cocoa Palette,Pop Colour,Spectrum,Artist Palette,Plum Shadow,Sunset Shadow','پالت کاکائو,سایه رنگی,طیف رنگ,پالت هنری,سایه آلویی,سایه غروب'],
['Face|صورت',[203,204,205,206,207,904],'Powder Edit,Glow Kit,Studio Essentials,Contour Edit,Earth Palette,Complexion Kit','ست پودر,ست درخشش,لوازم حرفه‌ای,ست کانتور,پالت خاکی,ست آرایش صورت'],
['Skin|پوست',[303,300,301,302,304,306],'Honey Serum,Daily Cream,Botanical Set,Gentle Care,Golden Drops,Silk Cream','سرم عسل,کرم روزانه,ست گیاهی,مراقبت ملایم,قطره طلایی,کرم ابریشم'],
['Fragrance|عطر',[402,401,403,405,406,409],'Rose Dusk,Clair,Ambre,Lumière,Petal Mist,Blush','غروب رز,کلر,کهربا,لومیر,مه گلبرگ,رایحه صورتی'],
['Hair|مو',[503,500,501,502,504,506],'Green Wash,Blossom Shampoo,Pure Cleanse,Daily Shampoo,Soft Wash,Floral Care','شوینده سبز,شامپو شکوفه,پاک‌کننده مو,شامپو روزانه,شامپو ملایم,مراقبت گل‌ها'],
['Nails|ناخن',[600,603,604,605,607,610],'Pink Veil,Red Trio,Jewel Tones,Candy,Earth Set,Nude Edit','لاک صورتی,سه‌گانه قرمز,رنگ جواهر,لاک آبنباتی,مجموعه خاکی,ست نود'],
['Body|بدن',[700,705,706,708,709,505],'Body Lotion,Artisan Soap,Ivory Bar,Soft Bar,Mineral Duo,Silk Lotion','لوسیون بدن,صابون دست‌ساز,صابون عاجی,صابون لطیف,دوگانه معدنی,لوسیون ابریشم'],
['Brushes|ابزار',[803,800,802,804,806,807],'Rose Brushes,Pro Tools,Blush Brush,Fan Set,Soft Touch,Detail Set','براش رز,ابزار حرفه‌ای,براش رژگونه,ست بادبزنی,لمس لطیف,ست ظریف'],
['Gifts|هدیه',[906,901,902,903,907,307],'Pink Ritual,Serum Box,Golden Hour,Flower Kiss,Velvet Gift,Natural Selection','مراقبت صورتی,جعبه سرم,ساعت طلایی,بوسه گل,هدیه مخملی,انتخاب طبیعی']];
const brands=['Maison Lumière','NOVA','Botanica','Mira','Atelier 09','ESSENZA'];
const types=['Dry|خشک','Oily|چرب','Normal|معمولی','Combination|مختلط'];
const shades=['#9d253d','#c5666a','#bc6251','#932c60','#aa6756','#d96476'];
const products=groups.flatMap(([cat,ids,en,fa],g)=>ids.map((photo,j)=>({id:g*6+j,g,photo,name:en.split(',')[j]+'|'+fa.split(',')[j],price:[22,32,42,38,95,24,12,16,26,69][g]+j*3,brand:brands[(j+g)%6],rating:(4+((g*5+j*7+8)%10)/10),stock:j===5&&g%3===0?0:8+j,deal:j===1||j===3,type:(g+j)%4})));
