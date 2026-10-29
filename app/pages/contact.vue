<script setup lang="ts">
useSeoMeta({
  title: "Start a Project — TerraLoop",
  description: "Start planning an environmental project with TerraLoop. Shape a practical brief for circularity, operations, ecological care or sustainability advisory.",
})

onMounted(() => {
  const projectForm = document.querySelector<HTMLFormElement>('[data-project-form]')
  if (!projectForm) return
  const copyButton = document.querySelector<HTMLButtonElement>('[data-copy-brief]')
  const downloadButton = document.querySelector<HTMLButtonElement>('[data-download-brief]')
  const status = document.querySelector<HTMLElement>('[data-form-status]')
  const serviceSelect = document.querySelector<HTMLSelectElement>('#service')
  const params = new URLSearchParams(location.search)
  const requested = params.get('service')
  if (requested && serviceSelect) {
    const match = [...serviceSelect.options].find((option) => option.value === requested)
    if (match) serviceSelect.value = match.value
  }
  const makeBrief = () => {
    if (!projectForm.reportValidity()) return null
    const form = new FormData(projectForm)
    return [
      'TERRALOOP — PROJECT ENQUIRY',
      '-----------------------------------',
      `Name: ${form.get('name')}`,
      `Organization: ${form.get('organization') || 'Not provided'}`,
      `Email: ${form.get('email')}`,
      `Service interest: ${form.get('service')}`,
      `Project location: ${form.get('location') || 'Not specified'}`,
      `Timeline: ${form.get('timeline') || 'Flexible'}`,
      '',
      'Project details:',
      `${form.get('details')}`,
    ].join('\n')
  }
  const announce = (message: string) => {
    if (!status) return
    status.textContent = message
    status.classList.add('is-shown')
  }
  copyButton?.addEventListener('click', async () => {
    const brief = makeBrief()
    if (!brief) return
    try {
      await navigator.clipboard.writeText(brief)
      announce('Your project brief has been copied. You can paste it into an email or message.')
    } catch {
      announce('Copy was blocked by your browser. Use “Download brief” instead.')
    }
  })
  downloadButton?.addEventListener('click', () => {
    const brief = makeBrief()
    if (!brief) return
    const url = URL.createObjectURL(new Blob([brief], { type: 'text/plain;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'terraloop-project-brief.txt'
    document.body.appendChild(link)
    link.click()
    link.remove()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
    announce('Your brief has been downloaded. No information was sent to TerraLoop.')
  })
})
</script>

<template>
<main id="main">
  <section class="page-hero"><div class="container page-hero-inner"><div class="bread"><NuxtLink to="/">Home</NuxtLink><span>/</span><span>Start a project</span></div><span class="eyebrow light">The beginning of something better</span><h1>Every change<br>starts with <em>a question.</em></h1><p>Tell us what matters, what you're exploring, or where you're looking for a better way forward. Start with a clear project brief.</p></div></section>
  <div class="container contact-layout">
    <aside class="contact-aside" data-reveal><span class="eyebrow dark">Start here</span><h2>Let's give your idea <em class="italic">a little room to grow.</em></h2><p>You don't need a fully formed plan. A challenge, a goal, or even a thoughtful question is enough to get started.</p><div class="contact-notes"><div class="contact-note"><span>01</span><div><strong>Tell the story</strong>What are you trying to change or improve?</div></div><div class="contact-note"><span>02</span><div><strong>Choose an area</strong>Identify the kind of support you're exploring.</div></div><div class="contact-note"><span>03</span><div><strong>Keep the brief</strong>Copy or download it to share through your chosen contact channel.</div></div></div></aside>
    <section class="form-shell" aria-labelledby="brief-title" data-reveal><div class="form-top"><h3 id="brief-title">Your project brief</h3><span>01 — DETAILS</span></div><p class="form-note">This tool organizes your enquiry into a shareable brief. It does not send or store your information; a direct enquiry channel can be connected when TerraLoop's business contact details are finalized.</p>
      <form data-project-form novalidate="false" @submit.prevent><div class="field-grid"><div class="field"><label for="name">Your name *</label><input type="text" name="name" id="name" placeholder="Full name" autocomplete="name" required maxlength="100"></div><div class="field"><label for="email">Email address *</label><input type="email" name="email" id="email" placeholder="name@example.com" autocomplete="email" required maxlength="254"></div></div>
        <div class="field-grid"><div class="field"><label for="organization">Organization</label><input type="text" name="organization" id="organization" placeholder="Company or organization" autocomplete="organization" maxlength="120"></div><div class="field"><label for="location">Project location</label><input type="text" name="location" id="location" placeholder="City or region" autocomplete="address-level2" maxlength="120"></div></div>
        <div class="field-grid"><div class="field"><label for="service">Area of interest *</label><select name="service" id="service" required><option value="">Select a focus area</option><option value="Circular materials & recovery">Circular materials & recovery</option><option value="Sustainable operations">Sustainable operations</option><option value="Land & ecological care">Land & ecological care</option><option value="Environmental advisory">Environmental advisory</option><option value="Not sure yet">Not sure yet</option></select></div><div class="field"><label for="timeline">Ideal timeline</label><select name="timeline" id="timeline"><option value="Flexible">Flexible / exploring</option><option value="Within a month">Within a month</option><option value="1–3 months">1–3 months</option><option value="3–6 months">3–6 months</option><option value="Long-term">Long-term</option></select></div></div>
        <div class="field"><label for="details">What would you like to explore? *</label><textarea id="details" name="details" placeholder="Share the challenge, your goals, the resources involved, or anything else that helps explain the idea..." required minlength="12" maxlength="4000"></textarea></div>
        <div class="form-actions"><button class="button button-dark" type="button" data-copy-brief>Copy project brief <span class="arr" aria-hidden="true">↗</span></button><button class="button button-outline-dark" type="button" data-download-brief>Download brief <span class="arr" aria-hidden="true">↓</span></button></div>
        <div class="form-status" role="status" aria-live="polite" data-form-status></div><p class="disclosure">* Required fields. Your entries stay in this browser unless you choose to copy or download them. No message is submitted by this form.</p>
      </form>
    </section>
  </div>
  <section class="container faq" aria-labelledby="faq-title"><div class="faq-grid"><div data-reveal><span class="eyebrow dark">A few useful answers</span><h2 id="faq-title">Before we<br><em class="italic">begin.</em></h2></div><div data-reveal><details class="faq-item"><summary>Do I need to know exactly which service I need?</summary><p>Not at all. Choose “Not sure yet” and describe your situation in your own words. The most important starting point is the challenge you want to understand.</p></details><details class="faq-item"><summary>Can one project involve several focus areas?</summary><p>Yes. Resource efficiency, material recovery, and environmental care are often connected. Use the project details field to describe the wider picture.</p></details><details class="faq-item"><summary>Does this form send an enquiry?</summary><p>No. It currently helps you prepare a useful, reusable brief on your own device. A direct contact inbox or secure submission endpoint can be connected once the business contact details are confirmed.</p></details><details class="faq-item"><summary>What happens to the information I enter?</summary><p>Nothing is sent to a server by the brief builder. You can copy the text or download a plain-text file. Closing the page without saving clears the form details.</p></details></div></div></section>
</main>
</template>
