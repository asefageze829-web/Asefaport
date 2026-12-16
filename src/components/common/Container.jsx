
function Container({ children, className = '' }) {
  return (
    <div
      className={`mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10 ${className}`}
    >
      {children}
    </div>
  )
}
<Container>
  <h1>Hello, I am Asefa</h1>
</Container>
export default Container
