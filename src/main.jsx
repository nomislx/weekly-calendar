import React, { useMemo, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { toPng } from 'html-to-image'
import heic2any from 'heic2any'
import './style.css'

const weekdays = ['星期一', '星期二', '星期三', '星期四', '星期五', '星期六', '星期日']
const pad = (n) => String(n).padStart(2, '0')
const toLocalDateInput = (date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
const addDays = (date, days) => { const next = new Date(date); next.setDate(next.getDate() + days); return next }
const getMonday = (date) => { const d = new Date(`${toLocalDateInput(date)}T12:00:00`); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d }
const solarFestivals = { '1-1':'元旦', '2-14':'情人节', '3-8':'妇女节', '3-12':'植树节', '4-1':'愚人节', '5-1':'劳动节', '5-4':'青年节', '6-1':'儿童节', '7-1':'建党节', '8-1':'建军节', '9-10':'教师节', '10-1':'国庆节', '12-24':'平安夜', '12-25':'圣诞节' }
const lunarFestivals = { '1-1':'春节', '1-15':'元宵节', '2-2':'龙抬头', '5-5':'端午节', '7-7':'七夕', '7-15':'中元节', '8-15':'中秋节', '9-9':'重阳节', '12-8':'腊八节', '12-23':'北方小年', '12-24':'南方小年' }
// 2026—2027年二十四节气日期（北京时间）
const solarTerms = {
  '2026-01-05': '小寒',
  '2026-01-20': '大寒',
  '2026-02-04': '立春',
  '2026-02-18': '雨水',
  '2026-03-05': '惊蛰',
  '2026-03-20': '春分',
  '2026-04-05': '清明',
  '2026-04-20': '谷雨',
  '2026-05-05': '立夏',
  '2026-05-21': '小满',
  '2026-06-05': '芒种',
  '2026-06-21': '夏至',
  '2026-07-07': '小暑',
  '2026-07-23': '大暑',
  '2026-08-07': '立秋',
  '2026-08-23': '处暑',
  '2026-09-07': '白露',
  '2026-09-23': '秋分',
  '2026-10-08': '寒露',
  '2026-10-23': '霜降',
  '2026-11-07': '立冬',
  '2026-11-22': '小雪',
  '2026-12-07': '大雪',
  '2026-12-22': '冬至',

  '2027-01-05': '小寒',
  '2027-01-20': '大寒',
  '2027-02-04': '立春',
  '2027-02-19': '雨水',
  '2027-03-06': '惊蛰',
  '2027-03-21': '春分',
  '2027-04-05': '清明',
  '2027-04-20': '谷雨',
  '2027-05-06': '立夏',
  '2027-05-21': '小满',
  '2027-06-06': '芒种',
  '2027-06-21': '夏至',
  '2027-07-07': '小暑',
  '2027-07-23': '大暑',
  '2027-08-08': '立秋',
  '2027-08-23': '处暑',
  '2027-09-08': '白露',
  '2027-09-23': '秋分',
  '2027-10-08': '寒露',
  '2027-10-23': '霜降',
  '2027-11-07': '立冬',
  '2027-11-22': '小雪',
  '2027-12-07': '大雪',
  '2027-12-22': '冬至'
}

// 中国大陆国务院办公厅已公布的 2026、2027 年节假日及调休安排。
// type=rest 表示放假，type=work 表示调休上班；普通周末不在此表中。
const officialDays = {
  '2026-01-01':['元旦','rest'],'2026-01-02':['元旦','rest'],'2026-01-03':['元旦','rest'],'2026-01-04':['调休上班','work'],
  '2026-02-14':['调休上班','work'], ...Object.fromEntries(Array.from({length:9},(_,i)=>[`2026-02-${pad(15+i)}`,['春节','rest']])), '2026-02-28':['调休上班','work'],
  '2026-04-04':['清明节','rest'],'2026-04-05':['清明节','rest'],'2026-04-06':['清明节','rest'],
  ...Object.fromEntries(Array.from({length:5},(_,i)=>[`2026-05-${pad(1+i)}`,['劳动节','rest']])), '2026-05-09':['调休上班','work'],
  '2026-06-19':['端午节','rest'],'2026-06-20':['端午节','rest'],'2026-06-21':['端午节','rest'],
  '2026-09-20':['调休上班','work'],'2026-09-25':['中秋节','rest'],'2026-09-26':['中秋节','rest'],'2026-09-27':['中秋节','rest'],
  ...Object.fromEntries(Array.from({length:7},(_,i)=>[`2026-10-${pad(1+i)}`,['国庆节','rest']])), '2026-10-10':['调休上班','work'],
  '2027-01-01':['元旦','rest'],'2027-01-02':['元旦','rest'],'2027-01-03':['元旦','rest'], '2027-01-31':['调休上班','work'],
  ...Object.fromEntries(Array.from({length:9},(_,i)=>[`2027-02-${pad(5+i)}`,['春节','rest']])), '2027-02-14':['调休上班','work'],
  '2027-04-03':['清明节','rest'],'2027-04-04':['清明节','rest'],'2027-04-05':['清明节','rest'],
  ...Object.fromEntries(Array.from({length:5},(_,i)=>[`2027-05-${pad(1+i)}`,['劳动节','rest']])), '2027-05-08':['调休上班','work'],
  '2027-06-09':['端午节','rest'],'2027-09-15':['中秋节','rest'],
  ...Object.fromEntries(Array.from({length:7},(_,i)=>[`2027-10-${pad(1+i)}`,['国庆节','rest']])), '2027-09-26':['调休上班','work'],'2027-10-09':['调休上班','work']
}
const lunarDayName = (value) => {
  const day = Number(value)
  const digits = ['','一','二','三','四','五','六','七','八','九','十']
  if (!Number.isInteger(day) || day < 1 || day > 30) return ''
  if (day === 10) return '初十'
  if (day < 10) return `初${digits[day]}`
  if (day < 20) return `十${digits[day - 10]}`
  if (day === 20) return '二十'
  if (day < 30) return `廿${digits[day - 20]}`
  return '三十'
}
const lunarDateParts = (date) => {
  try {
    const parts = new Intl.DateTimeFormat('zh-CN-u-ca-chinese', { month: 'long', day: 'numeric' }).formatToParts(date)
    let month = parts.find(p => p.type === 'month')?.value || ''
    const day = Number(parts.find(p => p.type === 'day')?.value || 0)
    if (month === '十一月') month = '冬月'
    if (month === '一月') month = '正月'
    return { month, day, full: `${month}${lunarDayName(day)}`, display: day === 1 ? month : lunarDayName(day) }
  } catch { return { month: '', day: 0, full: '农历暂不可用', display: '农历暂不可用' } }
}
const lunarDateText = (date) => lunarDateParts(date).full
const lunarKey = (text) => {
  const months = {正月:1,一月:1,二月:2,三月:3,四月:4,五月:5,六月:6,七月:7,八月:8,九月:9,十月:10,冬月:11,十一月:11,腊月:12,十二月:12}
  const monthName = Object.keys(months).find(k => text.startsWith(k))
  const dayName = text.slice(monthName?.length || 0)
  const days = {'初一':1,'初二':2,'初三':3,'初四':4,'初五':5,'初六':6,'初七':7,'初八':8,'初九':9,'初十':10,'十一':11,'十二':12,'十三':13,'十四':14,'十五':15,'十六':16,'十七':17,'十八':18,'十九':19,'二十':20,'廿一':21,'廿二':22,'廿三':23,'廿四':24,'廿五':25,'廿六':26,'廿七':27,'廿八':28,'廿九':29,'三十':30}
  return monthName && days[dayName] ? `${months[monthName]}-${days[dayName]}` : ''
}
function App() {
  const canvasRef = useRef(null), fileInputRef = useRef(null), photoImgRef = useRef(null), sampleCanvasRef = useRef(null)
  const [selectedDate, setSelectedDate] = useState('2026-12-14')
  const [photo, setPhoto] = useState(''), [photoName, setPhotoName] = useState('尚未选择照片'), [uploadMessage, setUploadMessage] = useState('')
  const [zoom, setZoom] = useState(1), [offsetX, setOffsetX] = useState(0), [offsetY, setOffsetY] = useState(0)
  const [note, setNote] = useState('在这里写下本周的留言……')
  const isComposing = useRef(false)
const handleNoteInput = (e) => {
  if (isComposing.current || e.nativeEvent.isComposing) {
    return
  }

  setNote(e.currentTarget.innerText)
}

const handleCompositionStart = () => {
  isComposing.current = true
}

const handleCompositionEnd = (e) => {
  isComposing.current = false
  setNote(e.currentTarget.innerText)
}
  const [busy, setBusy] = useState(false)
  const [noteColor, setNoteColor] = useState('#70879d')
  const [sampling, setSampling] = useState(false)
  const days = useMemo(() => { const start = getMonday(new Date(`${selectedDate}T12:00:00`)); return Array.from({length:7},(_,i)=>addDays(start,i)) }, [selectedDate])
  const dayInfo = (day) => {
  const lunarParts = lunarDateParts(day)
  const lunar = lunarParts.full
  const key = lunarKey(lunar)

  const dateKey = toLocalDateInput(day)
  const official = officialDays[dateKey]

  const holiday = official?.[1] === 'work'
    ? ''
    : (
        official?.[0] ||
        solarFestivals[`${day.getMonth()+1}-${day.getDate()}`] ||
        lunarFestivals[key] ||
        ''
      )

  const solarTerm = solarTerms[dateKey] || ''

  return {
    lunar: lunarParts.display,
    holiday,
    solarTerm,
    status: official?.[1] || ''
  }
}

const uploadPhoto = async (event) => {
  const file = event.target.files?.[0]
  if (!file) return

  const MAX_SIZE = 20 * 1024 * 1024
  const MAX_PIXELS = 40_000_000

  const extension = file.name.split('.').pop()?.toLowerCase()

  const isHeic = ['heic', 'heif'].includes(extension) ||
    ['image/heic', 'image/heif', 'image/heic-sequence', 'image/heif-sequence']
      .includes(file.type.toLowerCase())

  const supportedTypes = {
    jpg: 'image/jpeg',
    jpeg: 'image/jpeg',
    png: 'image/png',
    webp: 'image/webp',
    gif: 'image/gif',
  }

  const expectedType = supportedTypes[extension]

  const resetInput = () => {
    event.target.value = ''
  }

  if (file.size > MAX_SIZE) {
    setUploadMessage('图片不能超过 20 MB，请压缩后重新上传。')
    resetInput()
    return
  }

  if (!isHeic && !expectedType) {
    setUploadMessage('暂不支持该格式，请选择 JPG、PNG、WebP、GIF 或 HEIC。')
    resetInput()
    return
  }

  if (!isHeic && file.type && file.type !== expectedType) {
    setUploadMessage('文件格式与扩展名不一致，请重新选择图片。')
    resetInput()
    return
  }

  try {
    setUploadMessage(isHeic ? '正在转换 HEIC 图片…' : '正在读取图片…')

    let blob = file

    if (isHeic) {
      const converted = await heic2any({
        blob: file,
        toType: 'image/jpeg',
        quality: 0.92
      })

      blob = Array.isArray(converted) ? converted[0] : converted
    }

    if (!blob || !blob.type?.startsWith('image/')) {
      throw new Error('图片转换结果无效')
    }

    if (blob.size > MAX_SIZE) {
      throw new Error('转换后的图片超过 20 MB')
    }

    const imageUrl = URL.createObjectURL(blob)

    try {
      const dimensions = await new Promise((resolve, reject) => {
        const img = new Image()

        img.onload = () => {
          resolve({
            width: img.naturalWidth,
            height: img.naturalHeight
          })
        }

        img.onerror = () => reject(new Error('图片无法解码'))

        img.src = imageUrl
      })

      const pixels = dimensions.width * dimensions.height

      if (
        !dimensions.width ||
        !dimensions.height ||
        pixels > MAX_PIXELS
      ) {
        throw new Error('图片分辨率超过 4000 万像素')
      }
    } finally {
      URL.revokeObjectURL(imageUrl)
    }

    const reader = new FileReader()

    reader.onload = () => {
      setPhoto(String(reader.result))
      setPhotoName(file.name)
      setZoom(1)
      setOffsetX(0)
      setOffsetY(0)
      setUploadMessage(isHeic ? 'HEIC 已转换并载入。' : '照片已载入。')
    }

    reader.onerror = () => {
      setUploadMessage('读取照片失败，请换一张图片重试。')
    }

    reader.readAsDataURL(blob)

  } catch (error) {
    console.error(error)

    setUploadMessage(
      error.message === '图片分辨率超过 4000 万像素'
        ? '图片分辨率过高，最大支持 4000 万像素。'
        : error.message === '转换后的图片超过 20 MB'
          ? '转换后的图片超过 20 MB，请使用较小的图片。'
          : '图片读取或转换失败，请确认文件完整，或尝试转换为 JPG。'
    )
  } finally {
    resetInput()
  }
}

  const exportPng = async () => {
    const node = canvasRef.current
    if(!node || busy)return
    setBusy(true)
    try {
      // Capture the calendar element's real rendered bounds, not its preview wrapper.
      // Scale that exact square to 1080px so no wrapper/background is included.
      const rect = node.getBoundingClientRect()
      const side = Math.min(rect.width, rect.height)
      const dataUrl = await toPng(node, {
        cacheBust: true,
        pixelRatio: 1080 / side,
        width: side,
        height: side,
        style: {
          width: `${side}px`,
          height: `${side}px`,
          margin: '0',
          padding: '0',
          border: '0',
          boxSizing: 'border-box',
          aspectRatio: '1 / 1',
        },
      })
      const link=document.createElement('a')
      link.download=`weekly-calendar-${toLocalDateInput(days[0])}.png`
      link.href=dataUrl
      link.click()
    } catch(error) {
      console.error(error)
      alert('导出失败，请稍后重试。')
    } finally {
      setBusy(false)
    }
  }
const yearRange =
  days[0].getFullYear() === days[6].getFullYear()
    ? String(days[0].getFullYear())
    : `${days[0].getFullYear()}-${days[6].getFullYear()}`

const monthNames = [
  'Jan.', 'Feb.', 'Mar.', 'Apr.',
  'May.', 'Jun.', 'Jul.', 'Aug.',
  'Sep.', 'Oct.', 'Nov.', 'Dec.'
]

const firstMonth = days[0].getMonth()
const lastMonth = days[6].getMonth()

const monthRange = firstMonth === lastMonth
  ? monthNames[firstMonth]
  : `${monthNames[firstMonth]}-${monthNames[lastMonth]}`
  const shiftWeek=(amount)=>setSelectedDate(toLocalDateInput(addDays(new Date(`${selectedDate}T12:00:00`),amount*7)))
  const samplePhotoColor=(event)=>{
    if(!sampling || !photo || !photoImgRef.current) return false
    const area=event.currentTarget.getBoundingClientRect(), img=photoImgRef.current
    const x=(event.clientX-area.left)/area.width, y=(event.clientY-area.top)/area.height
    const canvas=sampleCanvasRef.current || document.createElement('canvas')
    sampleCanvasRef.current=canvas
    const width=1080, height=810; canvas.width=width; canvas.height=height
    const ctx=canvas.getContext('2d',{willReadFrequently:true})
    const scale=Math.max(width/img.naturalWidth,height/img.naturalHeight)
    const drawW=img.naturalWidth*scale, drawH=img.naturalHeight*scale
    const positionX=50+offsetX/2, positionY=50+offsetY/2
    const left=(width-drawW)*positionX/100, top=(height-drawH)*positionY/100
    ctx.save(); ctx.translate(width/2,height/2); ctx.scale(zoom,zoom); ctx.translate(-width/2,-height/2)
    ctx.drawImage(img,left,top,drawW,drawH); ctx.restore()
    const px=Math.max(0,Math.min(width-1,Math.round(x*width))), py=Math.max(0,Math.min(height-1,Math.round(y*height)))
    const [r,g,b]=ctx.getImageData(px,py,1,1).data
    setNoteColor('#'+[r,g,b].map(v=>v.toString(16).padStart(2,'0')).join(''))
    setSampling(false)
    return true
  }
  const handlePhotoClick=(event)=>{ if(sampling){event.stopPropagation(); if(!photo){setUploadMessage('请先上传照片，再使用吸色工具。');setSampling(false);return} samplePhotoColor(event);return} fileInputRef.current?.click() }
  return <main className="app-shell">
    <header className="topbar"><div><div className="eyebrow">WEEKLY CALENDAR STUDIO</div><h1>周历制作器 <span>V2.8</span></h1><p>自动显示农历、节日及法定节假日调休信息。</p></div><button className="export-button" onClick={exportPng} disabled={busy}>{busy?'正在生成…':'↓ 导出高清 PNG'}</button></header>
    <div className="workspace"><aside className="panel controls">
      <section className="control-section"><div className="section-heading"><span className="step">01</span><h2>照片</h2></div><label className="upload-box"><input ref={fileInputRef} type="file" accept="image/jpeg,image/png,image/webp,image/gif,image/heic,image/heif,.heic,.heif" onChange={uploadPhoto}/><span className="upload-icon">＋</span><strong>{photo?'更换照片':'上传照片'}</strong><small>建议使用横向 4:3 图片</small></label><div className="file-name" title={photoName}>{photoName}</div>{uploadMessage&&<div className="upload-message" role="status">{uploadMessage}</div>}
      <label className="range-label">缩放 <b>{zoom.toFixed(2)}×</b></label><input type="range" min="1" max="2.5" step=".01" value={zoom} onChange={e=>setZoom(+e.target.value)}/><label className="range-label">水平位置 <b>{offsetX}</b></label><input type="range" min="-100" max="100" value={offsetX} onChange={e=>setOffsetX(+e.target.value)}/><label className="range-label">垂直位置 <b>{offsetY}</b></label><input type="range" min="-100" max="100" value={offsetY} onChange={e=>setOffsetY(+e.target.value)}/></section>
      <section className="control-section"><div className="section-heading"><span className="step">02</span><h2>日期与标题</h2></div><label className="field-label" htmlFor="week-date">选择本周任意一天</label><div className="week-navigator"><button type="button" className="week-arrow" onClick={()=>shiftWeek(-1)} aria-label="上一周" title="上一周">‹</button><input id="week-date" className="date-input" type="date" value={selectedDate} onChange={e=>setSelectedDate(e.target.value)}/><button type="button" className="week-arrow" onClick={()=>shiftWeek(1)} aria-label="下一周" title="下一周">›</button></div><div className="date-hint">点击箭头前进或后退一周；也可直接选择日期</div></section>
      
      <section className="control-section last-section"><div className="section-heading"><span className="step">03</span><h2>自由留言</h2></div><div className="note-color-controls"><label htmlFor="note-color">留言文字颜色</label><div className="note-color-row"><input id="note-color" type="color" value={noteColor} onChange={e=>{setNoteColor(e.target.value);setSampling(false)}}/><span className="color-value">{noteColor.toUpperCase()}</span><button type="button" className={`eyedropper-button ${sampling?'active':''}`} onClick={()=>{if(!photo){setUploadMessage('请先上传照片，再使用吸色工具。');return}setSampling(v=>!v)}} title="从上传的照片中取色">⌁ 吸取照片颜色</button></div><div className="color-hint">{sampling?'请点击右侧预览照片中的任意位置取色。':'可直接选择颜色，或从上传的照片中吸取颜色。'}</div></div></section><div className="privacy-note">🔒 照片仅在你的浏览器中处理，不会上传到服务器。</div>
    </aside><section className="preview-area"><div className="preview-heading"><div><h2>实时预览</h2><p>导出画布 · 1:1 正方形 · 不留额外白边</p></div><span className="resolution-tag">1080 × 1080 基准尺寸</span></div><div className="canvas-wrap"><div className="calendar-canvas" ref={canvasRef}>
      <div className={`photo-area ${photo?'has-photo':''} ${sampling?'sampling':''}`} role="button" tabIndex={0} aria-label={photo?'点击更换周历照片':'点击上传周历照片'} onClick={handlePhotoClick} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();if(sampling&&photo){samplePhotoColor({currentTarget:e.currentTarget,getBoundingClientRect:()=>e.currentTarget.getBoundingClientRect(),clientX:e.currentTarget.getBoundingClientRect().left+e.currentTarget.clientWidth/2,clientY:e.currentTarget.getBoundingClientRect().top+e.currentTarget.clientHeight/2})}else fileInputRef.current?.click()}}}>{photo?<img ref={photoImgRef} className="cover-photo" src={photo} alt="周历照片" style={{objectPosition:`${50+offsetX/2}% ${50+offsetY/2}%`,transform:`scale(${zoom})`}}/>:<div className="photo-placeholder"><span>＋</span><strong>在这里放入你的照片</strong><small>4:3 横向照片 · 点击左侧上传</small></div>}<div className="photo-shade"/><div className="photo-change-hint">{photo?'点击照片更换':'点击此处上传照片'}</div><div className="photo-title left-title">{yearRange}</div>
<div className="photo-title right-title">{monthRange}</div><div className="weekday-row">{weekdays.map(day=><div key={day}>{day}</div>)}<div className="empty-weekday"/><div className="empty-weekday"/></div></div>
      <div className="calendar-area"><div className="calendar-grid">{days.map((day,index)=>{const info=dayInfo(day),weekend=index>=5;return <div className={`day-cell ${weekend?'weekend':''} ${info.status?'has-status':''}`} key={toLocalDateInput(day)} style={{color:weekend?'#3c6c9a':'#70879d'}}><div className="solar-date" >{day.getMonth()+1}.{day.getDate()}</div><div className="lunar-placeholder">{info.lunar}</div><div className="holiday-placeholder">
  {info.holiday && <div>{info.holiday}</div>}
  {info.solarTerm && <div>{info.solarTerm}</div>}
</div>{info.status&&<span className={`day-status ${info.status}`}>{info.status==='rest'?'休':'班'}</span>}</div>})}<div className="note-cell" style={{background:'#ffffff',color:noteColor}}>
<div
  className="note-content"
  contentEditable
  suppressContentEditableWarning
  onInput={handleNoteInput}
  onCompositionStart={handleCompositionStart}
  onCompositionEnd={handleCompositionEnd}
  spellCheck={false}
  ref={(el) => {
    if (el && !el.dataset.initialized) {
      el.innerText = note
      el.dataset.initialized = 'true'
    }
  }}
/>
</div></div></div>
    </div></div><div className="preview-footnote">农历与常见节日自动计算；2026–2027 年法定节假日及调休标识按国务院办公厅公布安排预设。</div></section></div></main>
}
createRoot(document.getElementById('root')).render(<App />)
