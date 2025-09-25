export declare const pluginDevelopment: {
    title: string;
    description: string;
    content: {
        overview: {
            definition: string;
            architecture: string;
            types: string[];
        };
        gettingStarted: {
            prerequisites: string[];
            scaffolding: {
                command: string;
                options: string[];
            };
        };
        pluginStructure: {
            frontend: {
                structure: string[];
                key_files: {
                    "plugin.ts": string;
                    "routes.ts": string;
                    "index.ts": string;
                };
            };
            backend: {
                structure: string[];
                key_files: {
                    "plugin.ts": string;
                    "router.ts": string;
                    "database.ts": string;
                };
            };
        };
        commonPatterns: {
            entityProvider: string;
            processor: string;
            scaffolder_actions: string;
            search_collators: string;
            permission_policies: string;
        };
        apis: {
            catalog_api: string;
            scaffolder_api: string;
            techdocs_api: string;
            auth_api: string;
            config_api: string;
        };
        testing: {
            unit_tests: string;
            integration_tests: string;
            e2e_tests: string;
        };
        deployment: {
            local_development: string;
            packaging: string;
            installation: string;
        };
        bestPractices: string[];
    };
};
//# sourceMappingURL=plugin-development.d.ts.map