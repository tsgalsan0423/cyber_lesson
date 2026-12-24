// Store text only. Never accept markup, selectors, or executable slide code.
export function presentationChanges(row, body) {
  const source = body?.edits
  if (!source || typeof source !== 'object' || Array.isArray(source)) throw new Error('Текстийн өөрчлөлт буруу байна.')
  const entries = Object.entries(source)
  if (entries.length > 2000) throw new Error('Текстийн өөрчлөлт хэт олон байна.')
  const edits = Object.create(null)
  for (const [key, value] of entries) {
    if (!/^(cover-title|cover-description|[ps]\d+:\d+(?:\.\d+)*:t\d+)$/.test(key) || typeof value !== 'string' || value.length > 7000) throw new Error('Текстийн өөрчлөлт буруу байна.')
    edits[key] = value.replace(/\r\n?/g, '\n')
  }
  if (JSON.stringify(edits).length > 500000) throw new Error('Текстийн өөрчлөлт хэт том байна.')
  const content = JSON.parse(row.content_json || '[]')
  if (!Array.isArray(content) || !content.length) throw new Error('Слайдын агуулга олдсонгүй.')
  content[0] = {...content[0], presentationEdits: edits}
  const title = Object.hasOwn(edits, 'cover-title') ? edits['cover-title'].trim() : row.title
  const description = Object.hasOwn(edits, 'cover-description') ? edits['cover-description'].trim() : row.description
  if (!title || title.length > 160 || !description || description.length > 600) throw new Error('Хичээлийн нэр 1–160, тайлбар 1–600 тэмдэгт байна.')
  let quiz = JSON.parse(row.quiz_json || '[]')
  if (body.quiz !== undefined) {
    if (!Array.isArray(body.quiz) || body.quiz.length !== quiz.length) throw new Error('Шалгалтын асуултын тоо өөрчлөгдсөн байна.')
    quiz = body.quiz.map(q => {
      if (typeof q.question !== 'string' || !q.question.trim() || q.question.length > 700 || !Array.isArray(q.options) || q.options.length < 2 || q.options.some(o => typeof o !== 'string' || !o.trim() || o.length > 500) || !Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.options.length || typeof q.explain !== 'string' || !q.explain.trim() || q.explain.length > 1200) throw new Error('Шалгалтын асуулт, сонголт, зөв хариулт, тайлбарыг бүрэн оруулна уу.')
      return {question:q.question.trim(), options:q.options.map(o=>o.trim()), answer:q.answer, explain:q.explain.trim()}
    })
  }
  return {title, description, content_json:JSON.stringify(content), quiz_json:JSON.stringify(quiz)}
}
