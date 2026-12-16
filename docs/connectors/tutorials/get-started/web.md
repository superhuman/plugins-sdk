---
nav: In the browser
description: Build your first connector in minutes using the Plugin Studio web editor.
icon: octicons/browser-16
---

# Get started in the browser

The fastest and easiest way to create a connector is to use our web-based Plugin Studio. You don't need to download any code or tools, just make sure you have:

1. A Superhuman account, with
2. [Doc Maker access][hc_doc_maker] in your workspace.

If you're new to Superhuman Docs, [sign up][coda_sign_up] for a free account and you'll automatically be made a Doc Maker in your personal workspace.

<iframe width="560" height="315" src="https://www.youtube.com/embed/nZVb8w77yqY" title="YouTube video player: Get started in the browser" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>


## Navigate to the Plugin Studio

The Plugin Studio is built right in to the Superhuman Docs application. To get there:

1. Open [Superhuman Docs][coda_home] in your browser.
1. Click your workspace name to open its dropdown. If you are a member of multiple workspaces, instead click the three dots next to a workspace.
1. Click the **Packs** menu item.
1. Click the **Create Pack** button in the upper right.

!!! tip
    Type **[pack.new](https://pack.new)** into your browser to quickly create a new connector.

You are now in the Plugin Studio, ready to start building!

<video style="width:auto" loop muted autoplay alt="Recording of navigating to the Plugin Studio." class="screenshot"><source src="site:images/web_ide_navigate.mp4" type="video/mp4"></source></video>


## Create a connector from an example

When starting a new connector, you have the choice to begin with an existing example or start from scratch. In this tutorial we'll use the basic [Hello World][samples_hello_world] sample code. Take a moment to read through the code and comments and get an understanding of how a connector is structured.

Next we'll use the Plugin Studio to build that code and get it ready to use:

1. Click on the **Hello World** example to add in the sample code.

1. Click on the connector name **Untitled Pack** in the upper left, and change it to "Hello World".

1. Click the **Build** button in the bottom left.

    This checks your connector for errors and Packages it up for use in a doc. It can take a few seconds for the build to complete.

1. When the confirmation screen appears, click **Create a test doc**.

Your connector is now built and ready to use!

<video style="width:auto" loop muted autoplay alt="Recording of building the connector." class="screenshot"><source src="site:images/web_ide_build.mp4" type="video/mp4"></source></video>


## Use the connector

The connector can now be installed in any of your docs, and the test doc you created comes with the connector pre-installed. Now let's use your new connector in the document.

--8<-- "connectors/tutorials/get-started/.use.md"


## Update the connector

Now that you have your connector up and running let's make a change to how it works.

1. Back in the Plugin Studio, update your code to say "Howdy" instead of "Hello":

    ```ts hl_lines="2" no_lint
    execute: async function ([name]) {
        return "Howdy " + name + "!";
    },
    ```

1. Click the **Build** button again to rebuild your connector with this change.
1. When the Build has completed, switch back to your test document.

    You'll notice that the formula is still returning `Hello World!`, and that's because formulas aren't automatically recalculated when you update your connector code.

--8<-- "connectors/tutorials/get-started/.rebuild.md"

<video style="width:auto" loop muted autoplay alt="Recording of rebuilding the connector." class="screenshot"><source src="site:images/web_ide_rebuild.mp4" type="video/mp4"></source></video>


## Next steps

You've built your first connector, congrats! 🎉 Now that you have some experience with the mechanics of building and using connectors, here are some recommended next steps:

- Learn about connector basics by reading through the [available guides][guides].
- Check out the [code examples][samples] to see examples of specific connector features as well as complete sample connectors.


[coda_sign_up]: https://docs.superhuman.com/signup
[coda_home]: https://docs.superhuman.com/docs
[hc_doc_maker]: https://help.coda.io/hc/en-us/articles/39556004184077-Roles-in-Coda-Doc-Makers-Admins-and-Editors
[samples_hello_world]: ../../../connectors/examples/complete/hello-world.md
[samples]: ../../../connectors/examples/feature/formula.md
[guides]: ../../features/formulas.md
