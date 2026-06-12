type Credentials = {
  user: string;
  accessKey: string;
}

type BuildInfo = {
  build: string;
  name: string;
};

type BaseLTOptions = {  
  video: boolean;
  network: boolean;
  tunnel: boolean;
  console: boolean;
};

type ProjectInfo = {
  browserName: string;
  browserVersion: string;
  platform: string;
}

const defaultLTOptions: BaseLTOptions = {
  video: true,
  network: true,
  tunnel: false,
  console: true,
};

const projectCaps: { [key: string]: ProjectInfo } = {
  'lambdatest::Chrome@149.0::Windows 11': {
    browserName: 'Chrome',
    browserVersion: '149.0',
    platform: 'Windows 11',
  },
  'lambdatest::pw-webkit@26.0::macOS Sonoma': {
    browserName: 'pw-webkit',
    browserVersion: '26.0',
    platform: 'macOS Sonoma',
  },
  'lambdatest::pw-chrome@145.0::Windows 11': {
    browserName: 'pw-chromium',
    browserVersion: '145.0',
    platform: 'Windows 11',
  },
  'default': {
    browserName: 'Chrome',
    browserVersion: 'latest',
    platform: 'Windows 11',
  },
};

class CapabilitiesBuilder {

  private ltOptions: BaseLTOptions = defaultLTOptions
  private buildInfo: BuildInfo | null = null;
  private projectInfo: ProjectInfo | null = null;
  private credentials: Credentials | null = null;

  constructor(projectName?: string) {
    if (projectName) {
      this.setProjectInfo(projectName);
    }
  }

  async setProjectInfo(projectName: string): Promise<CapabilitiesBuilder> {
    if (!projectCaps[projectName]) {
      console.error(`No capabilities found for project '${projectName}'.`);
      console.log('Using default capabilities:', projectCaps['default']);
    }

    this.projectInfo = projectCaps[projectName] || projectCaps['default'];
    return this;
  }

  setLTCredentials(credentials?: Partial<Credentials>): CapabilitiesBuilder {
    const user = credentials?.user || process.env.LT_USERNAME || undefined;
    const accessKey = credentials?.accessKey || process.env.LT_ACCESS_KEY || undefined;
    if (!user || !accessKey) {
      throw new Error('If not passed as arguments, credentials must be set as environment variables!');
    }

    this.credentials = {user, accessKey }
    return this;
  }

  setBuildInfo(buildInfo: Partial<BuildInfo>): CapabilitiesBuilder {
    this.buildInfo = {
      build: buildInfo.build || `Playwright Build - ${new Date().toISOString()}`,
      name: buildInfo.name || 'Unnamed Test',
    };
    return this;
  }

  asJSONString(): string {
    if (this.credentials === null) {
      throw new Error('Credentials not set. Call setLTCredentials() before getting capabilities.');
    }
    if (this.projectInfo === null) {
      this.setProjectInfo('default');
    }
    if (this.buildInfo === null) {
      this.setBuildInfo({}); // Pass an empty object to use default values
    }

    const capabilities = {
      browserName: this.projectInfo?.browserName,
      browserVersion: this.projectInfo?.browserVersion,
      "LT:Options": {
        platform: this.projectInfo?.platform,
        ...this.buildInfo,
        ...this.credentials,
        ...this.ltOptions,
      },
    }

    return JSON.stringify(capabilities);
  }
}
export { CapabilitiesBuilder, type BuildInfo };