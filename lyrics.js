/*
 * FILE LYRIC (tùy chọn) - đặt cùng thư mục với index.html
 *
 * Bạn tự dán lời bài hát kèm mốc thời gian vào đây, theo định dạng LRC:
 *   [phút:giây.phần trăm giây]Nội dung dòng lyric
 * Mỗi dòng ứng với thời điểm dòng đó bắt đầu hát trong file nhạc.
 * Dòng để trống sau mốc thời gian (ví dụ "[00:08.00]") sẽ hiện ký hiệu ♪ cho đoạn nhạc đệm.
 */
window.LYRICS_LRC = `
[00:00.00]
[00:07.80]Jingle bell, jingle bell, jingle bell rock
[00:11.60]Jingle bells swing and jingle bells ring
[00:15.40]Snowin' and blowin' up bushels of fun
[00:19.80]Now the jingle hop has begun
[00:23.30]Jingle bell, jingle bell, jingle bell rock
[00:27.20]Jingle bells chime in jingle bell time
[00:31.20]Dancin' and prancin' in Jingle Bell Square
[00:35.20]In the frosty air
[00:39.00]What a bright time, it's the right time
[00:43.00]To rock the night away
[00:46.80]Jingle bell time is a swell time
[00:51.60]To go glidin' in a one-horse sleigh
[00:55.00]Giddy-up jingle horse, pick up your feet
[00:59.00]Jingle around the clock
[01:02.90]Mix and a-mingle in the jinglin' feet
[01:07.50]That's the jingle bell rock
[01:11.20]Jingle bell, jingle bell, jingle bell rock
[01:15.10]Jingle bells chime in jingle bell time
[01:19.00]Dancin' and prancin' in Jingle Bell Square
[01:23.20]In the frosty air
[01:27.00]What a bright time, it's the right time
[01:31.00]To rock the night away
[01:34.80]Jingle bell time is a swell time
[01:39.60]To go glidin' in a one-horse sleigh
[01:43.00]Giddy-up jingle horse, pick up your feet
[01:47.00]Jingle around the clock
[01:51.00]Mix and a-mingle in the jinglin' feet
[01:55.50]That's the jingle bell
[01:57.60]That's the jingle bell
[01:59.60]That's the jingle bell rock
[02:04.50]
`;

/*
 * Cách khác (không bắt buộc): dùng mảng thay cho LRC, thời gian tính bằng giây
 *   window.LYRICS = [
 *     { t: 8.0,  text: 'Dòng lyric thứ nhất' },
 *     { t: 12.5, text: 'Dòng lyric thứ hai' }
 *   ];
 */