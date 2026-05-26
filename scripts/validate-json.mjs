import fs from 'fs'

const path = './public/properties.json'
const text = fs.readFileSync(path, 'utf8')
try {
  const data = JSON.parse(text)
  const incomplete = data.filter(
    (r) =>
      !r.property_id ||
      !r.tenant ||
      !r.status ||
      r.collection_inr === undefined ||
      !r.registration_date,
  )
  console.log('OK parse, records:', data.length)
  console.log('Incomplete records:', incomplete.length)
  if (incomplete[0]) console.log('Example:', incomplete[0].property_id)
} catch (e) {
  console.log('PARSE ERROR:', e.message)
}
