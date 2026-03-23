// DocGen-Core - OpenAPI/Swagger Generator
// Agents should use this to auto-generate API docs

export interface OpenAPIEndpoint {
  path: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  summary: string;
  description: string;
  parameters: any[];
  requestBody?: any;
  responses: {
    [statusCode: string]: any;
  };
  tags: string[];
}

export function generateOpenAPISpec(endpoints: OpenAPIEndpoint[]) {
  const spec = {
    openapi: '3.0.0',
    info: {
      title: 'API Documentation',
      version: '1.0.0',
    },
    paths: {},
  };

  endpoints.forEach((endpoint) => {
    if (!spec.paths[endpoint.path]) {
      spec.paths[endpoint.path] = {};
    }

    spec.paths[endpoint.path][endpoint.method.toLowerCase()] = {
      summary: endpoint.summary,
      description: endpoint.description,
      parameters: endpoint.parameters,
      requestBody: endpoint.requestBody,
      responses: endpoint.responses,
      tags: endpoint.tags,
    };
  });

  return spec;
}
