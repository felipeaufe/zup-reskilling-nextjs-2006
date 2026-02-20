# ADR Module CSS

O desafio sugere a escolha entre 3 poções de estilização, são elas:

- Module CSS;
- Style JSX;
- Styled Components.

Ambas as possibilidades resolvem, porém pensando em facilidade de manutenção, curva de aprendizagem e complexidade de código, optei por Module CSS.

## Porque Module CSS?

Por ser um arquivo CSS puro, temos acesso ao poder do CSS3 e a facilidade da inclusão com className, bastante similar com o HTML/CSS puro.

Já o Style JSX pode trazer uma complexidade visual por embutir junto ao .tsx a tag `<style>`, misturando lógica de UI com estilização.

O Styled Component já seria uma ótima opção para componentização de estilos, uma ótima opção para projetos com Design System e com uma escala maior.
