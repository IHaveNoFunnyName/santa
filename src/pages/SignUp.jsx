import { useState } from 'react'

export default function SignUp({ setPage }) {
  const [error, setError] = useState(null)
  const submit = async (formData) => {
    try {
      const res = await fetch('https://neffytron.com/santa/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(formData))
      })
      if (!res.ok) throw new Error(await res.text())
      setPage(1)
    } catch (err) {
      console.error(err)
      setError(err.message)
    }
  }
  return (
    <>
      <h1>Sign Up</h1>
      <form onSubmit={(e) => { e.preventDefault(); submit(new FormData(e.target)) }} style={{ display: 'grid', gridTemplateColumns: 'auto auto', justifyItems: 'center', alignItems: 'center' }}>
        <label htmlFor='name'>
          Name:&nbsp;
        </label>
        <input type="text" name="name" id="name" />
        <label htmlFor='password'>
          Password:&nbsp;
        </label>
        <input type="password" name="password" id="password" />
        <label htmlFor='gift'>
          Gift Ideas:&nbsp;
        </label>
        <textarea name="gift" id="gift" />
        <button type="submit" style={{ gridColumn: 'span 2', width: 'max-content' }}>Sign Up</button>
      </form>
      {error && <div style={{ color: 'red' }}>{error}</div>}
      <sup style={{ width: '100%' }}>
        It seems overkill to have emails or a proper password reset system for this, so send me a message if you need to reset your password
        <br />
        Don't worry, I do properly store your password and have no access to it
      </sup>
    </>
  )
}
