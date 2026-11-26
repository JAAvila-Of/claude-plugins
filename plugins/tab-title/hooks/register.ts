import type { Register } from 'claude-code'

// Claude Code draws the tab as its status icon plus the session's title and
// keeps redrawing it, so writing the title from outside never sticks. Renaming
// the session instead keeps the icons and puts the text in the tab.
export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'title',
      description: 'Pone el texto como título del tab (renombra la sesión)',
      argumentHint: '<texto>',
    })

    return next(e)
  })

  on('command.run', { command: 'title' }, async ($, e) => {
    const title = e.args.trim()
    if (!title) return { text: 'Uso: /title <texto>', isTextDisplayOnly: true }
    // A command can't run another while it holds the turn: rename once this
    // one has answered.
    $.clock.after(0, async () => {
      try {
        await $.command.run({ command: 'rename', args: title })
      } catch (error) {
        $.ui.toast(`No pude renombrar la sesión: ${String(error)}`)
      }
    })

    return { text: `Título: ${title}`, isTextDisplayOnly: true }
  })
}
