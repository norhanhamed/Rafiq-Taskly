
const Cookies = {
  set(name: string, value: string, maxAge: number) {
    document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${maxAge}; SameSite=Lax`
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
