# Dilshan S Retoucher Website — Setup Guide (සිංහල)

මෙය Next.js + Supabase භාවිතා කරන online portfolio website එකකි. Vercel හි deploy කළ හැක. Website එකේ WhatsApp order link එක දැනට `+94 70 210 8284` ලෙස සකසා ඇත.

## 1. අවශ්‍ය ගිණුම්
- GitHub account එකක්
- Vercel account එකක්
- Supabase account එකක්

## 2. Supabase සකස් කිරීම
1. https://supabase.com වෙත ගොස් project එකක් සාදන්න.
2. Project Dashboard → SQL Editor → New query වෙත යන්න.
3. මේ project එකේ `supabase-setup.sql` ගොනුවේ සම්පූර්ණ SQL එක paste කර Run කරන්න.
4. Authentication → Users වෙත ගොස් ඔබගේ Admin email/password user එකක් සාදන්න.
5. Project Settings → API වෙතින් Project URL සහ anon/public key එක copy කරගන්න.

## 3. GitHub වෙත upload කිරීම
1. ZIP එක extract කරන්න.
2. GitHub හි New repository එකක් සාදන්න.
3. Extract කළ project files සියල්ල repository එකට upload කරන්න.

## 4. Vercel deploy කිරීම
1. https://vercel.com වෙත ගොස් GitHub account එක connect කරන්න.
2. Add New → Project තෝරා repository එක import කරන්න.
3. Environment Variables දෙකක් add කරන්න:
   - `NEXT_PUBLIC_SUPABASE_URL` = Supabase Project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = Supabase anon/public key
4. Deploy ඔබන්න. Vercel විසින් `*.vercel.app` address එකක් ලබාදෙයි.

## 5. Photos upload කිරීම
1. Website එකේ `/admin` වෙත යන්න.
2. Supabase Authentication → Users හි ඔබ සෑදූ email/password එකෙන් login වෙන්න.
3. Photo title, category සහ image එක තෝරා Upload Photo කරන්න.
4. Public website එකේ Portfolio Gallery එකේ photo එක දිස්වේ.

## වැදගත් ආරක්ෂක සටහන
- Supabase `service_role` key එක කිසිවිටෙක website code හෝ Vercel public environment variable එකකට දාන්න එපා.
- මේ starter එකේ login කළ ඕනෑම authenticated user කෙනෙකුට upload/insert permission ඇත. Admin user එක පමණක් තබාගන්න; පසුව අවශ්‍ය නම් role-based admin policy එකක් එක් කරන්න.
- දැනට gallery එකේ Before image URL එක database එකේ තබාගන්නවා; public gallery එකේ main/after image පමණක් පෙන්වයි. Before/After slider එක ඊළඟ අදියරේ එක් කළ හැක.
- Website එක publish කිරීමට GitHub, Supabase සහ Vercel ගිණුම් ඔබ විසින් සම්බන්ධ කළ යුතුය. මෙම ZIP එක සකස් කළ source project එකයි; දැනට public internet එකට deploy කර නැත.
