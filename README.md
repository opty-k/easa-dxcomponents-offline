# Using Custom Components in Constellation

## Overview

This project provides you with an environment to extend Constellation by giving you tools to create and publish custom components that are not available from the Constellation installation.

## Before you begin

Review the following checklist before you create a Constellation DX component:

## Design considerations

Involve an Experience Designer in your process. This will help you determine the exact issue to be resolved. For more information on the role of an Experience Designer, see **Experience Designer** [here](https://community.pega.com/roles/experience-designer).

## The Experience Designer must meet the following requirements:

Must have a background in UI and UX design.
Must understand Pega's best practices for design. For more information, see **Best practices for designing with the Constellation design system** [here](https://design.pega.com/design/getting-started/).

## Functionality considerations

Check if an existing component in App Studio contains the features you need. If not, check for existing components that contain similar features.
Connect with Pega Support to find out if a component containing a similar feature will be included in the next release. If yes, assess if you can wait for the next release.

## Maintenance considerations

Ensure you have the bandwidth to maintain the Constellation DX component and keep it up-to-date with every release of Pega Infinity. Evaluate if doing this might prevent you from upgrading to future releases of Pega Infinity.
Evaluate if you are able to meet the compliance standards for data privacy and accessibility for Constellation DX components. Note that not meeting these standards might lead to legal compliance issues.

For more info [here](https://pega-dev.zoominsoftware.io/bundle/constellation-dx-components/page/constellation-dx-components/custom-components/design-requirements-constellation-dx-components.html).

## Prerequisites

Ensure you have access to the following in your system:

- Pega Infinity Server version 25.1 or later

- Git version 2.30 or later

- System node version >= 24.4.1

- System npm version 11.4.2

## Latest Documentation

Find the latest documentation on using **DX Component Builder** [here](https://docs.pega.com/bundle/constellation-dx-components/page/constellation-dx-components/custom-components/whats-new-constellation-dx-component-builder.html)

## Caveats
This library can contain only componenets which can work on mobile device while its offline. For any other component use other library (e.g. easa-dxcomponents).
Componentr are selected fro offile use per library so we musn't add here these not working in offline.  

# How to

## Setup
1. Fork repository to your own GitHub account.
2. Clone the fork
```shell
git clone https://github.com/<your-git-account>/easa-dxcomponents-offline.git
```
3. setup project NOTE: this will take several minutes 
```shell
cd easa-dxcomponents-offline
npm install
```
4. create library, accept proposed parameters, say "No" to "Would you like to update your code ?" 
```shell
npm run createLib
``` 

## Changes - build/publish to PEGA
Ensure correct ruleset/ruleset version is set in tasks.config.json, target app must be default app of operator 
```shell
npm run buildComponent
```
```shell
npm run authenticate
``` 
above creates token valid about 1 hour 
```shell
npm run publish 
```

## Changes - pushing into repo  
1. push into fork repository
```shell
git add ...
```
```shell
git commit -m "commit message"
```
```shell
git push origin main
```
2. create a Pull Request to this repository
