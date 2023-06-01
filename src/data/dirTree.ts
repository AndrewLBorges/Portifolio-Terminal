import { DirectoryType } from "../types/directory";

export const directoryTree: DirectoryType = {
    name: 'root',
    isFile: false,
    children: [
        {
            name: 'subgrupo1',
            isFile: false,
            children: [
                {
                    name: 'projeto1',
                    isFile: true,
                    children: null
                },
                {
                    name: 'projeto2',
                    isFile: true,
                    children: null
                }
            ]
        },
        {
            name: 'subgroup2',
            isFile: false,
            children: [
                {
                    name: 'projeto1',
                    isFile: true,
                    children: null
                },
                {
                    name: 'projeto2',
                    isFile: true,
                    children: null
                }
            ]
        }
    ]
};