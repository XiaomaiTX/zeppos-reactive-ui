#!/usr/bin/env node
import { Command } from 'commander';
const program = new Command();
program.on('--help', () => {
   console.log('\n运行  -h | --help 查看命令使用。\n')
})
program
    .command('add')
    .description('添加UI组件')
    .action(() => {
       console.log('添加UI组件');
    })

program.parse(process.argv)