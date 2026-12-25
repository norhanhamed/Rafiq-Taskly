
const Cookies = {
 set(name: string, value: string, maxAge?: number) {
    const maxAgeAttribute = maxAge ? `; max-age=${maxAge}` : ''

    document.cookie = `${name}=${encodeURIComponent(value)}; path=/${maxAgeAttribute}; SameSite=Lax`
},

  get(name: string) {
    const cookie = document.cookie
      .split('; ')
      .find((item) => item.startsWith(`${name}=`))

    return cookie
      ? decodeURIComponent(cookie.substring(name.length + 1))
      : null
  },

  remove(name: string) {
    document.cookie = `${name}=; path=/; max-age=0`
  },
}

export default Cookies
