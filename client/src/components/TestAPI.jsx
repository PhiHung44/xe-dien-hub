import { useEffect, useState } from 'react'

export default function TestAPI() {
  const [data, setData] = useState(null)

  useEffect(() => {
    fetch('http://localhost:5000/api/test')
      .then(res => res.json())
      .then(json => setData(json.message))
  }, [])

  return (
    <div className="text-lg font-semibold text-green-600">
      {data ? data : 'Đang tải...'}
    </div>
  )
}
