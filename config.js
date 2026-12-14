/* Course links: edit this file to update a demo. Regenerate its separate QR image if its URL changes. */
window.BHI_CONFIG = {
  siteUrl: 'https://aimed-hku.github.io/bhi-2026/',
  demos: [
    {
      number: '01', label: 'Demo 1', title: 'Generation with VAEs and GANs',
      description: 'Explore AE, VAE, and GAN models with BloodMNIST. Change the latent code, generate blood-cell images, and investigate mode collapse.',
      tags: ['AE', 'VAE', 'GAN', 'BloodMNIST'],
      note: 'Pretrained models included · CPU is sufficient',
      url: 'https://colab.research.google.com/drive/1CJrzDe8um4A3juA_muh4h-j5O_AYlqgZ',
      qrImage: 'Demo-1-QR.png',
      available: true
    },
    {
      number: '02', label: 'Demo 2', title: 'Diffusion and Flow Matching',
      description: 'Explore diffusion and flow matching through 2D transport and CT image generation. Compare sampling budgets and investigate CT restoration.',
      tags: ['Diffusion', 'Flow Matching', 'CT Imaging'],
      note: 'Pretrained models included · CPU works; GPU speeds up sampling',
      url: 'https://colab.research.google.com/drive/1L3uZhg_xrCwLKJoB7CzJla4kEATquh8n?usp=sharing',
      qrImage: 'Demo-2-QR.png',
      available: true
    },
    {
      number: '03', label: 'Demo 3', title: 'Multimodal Medical Agent',
      description: 'Work through a small Qwen-based workflow using a synthetic spine image and fictional patient records.',
      tags: ['Qwen', 'Multimodal AI'],
      note: 'Follow the runtime instructions in the notebook',
      url: 'https://colab.research.google.com/drive/1Bgeud9MAgkfdnq5hE-qsUcarTG-D4L2K?usp=sharing',
      qrImage: 'Demo-3-QR.png?v=20261214-demo3',
      available: true
    }
  ]
};
