declare module '*.module.css' {
  // allow dot access like `styles.page` for CSS modules only
  const classes: any;
  export default classes;
}
