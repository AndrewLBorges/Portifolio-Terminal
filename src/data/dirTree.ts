import { DirectoryType } from "../types/directory";

export const directoryTree: DirectoryType = {
    name: '',
    isFile: false,
    subDir: [
        {
            name: 'subgrupo1',
            isFile: false,
            subDir: [
                {
                    name: 'projeto1',
                    isFile: false,
                    subDir: [
                        {
                            name: 'teste',
                            isFile: true,
                            subDir: []
                        }
                    ]
                },
                {
                    name: 'projeto2',
                    isFile: true,
                    subDir: []
                }
            ]
        },
        {
            name: 'subgroup2',
            isFile: false,
            subDir: [
                {
                    name: 'projeto1',
                    isFile: true,
                    subDir: []
                },
                {
                    name: 'projeto2',
                    isFile: true,
                    subDir: []
                }
            ]
        }
    ]
};