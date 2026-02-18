# Gems Square Image Assets Structure

This document outlines the organized image folder structure for the Gems Square forklift website.

## 📁 Folder Structure

```
src/assets/images/
├── hero/                    # Hero section banner images
├── products/               # Product category and spare parts images
├── services/               # Service-related forklift images
└── background/             # Background and texture images
```

## 🖼️ Image Categories

### 🎯 Hero Images (`/hero/`)
- `hero-forklift-operation.jpg` - Main homepage hero banner
- `forklift-parts-hero.jpg` - Products page hero
- `forklift-services-hero.jpg` - Services page hero
- `forklift-contact-hero.jpg` - Contact page hero
- `forklift-about-hero.jpg` - About page hero

### 📦 Product Images (`/products/`)
- `forklift-spare-parts.jpg` - Default product placeholder
- `engine-parts.jpg` - Engine components category
- `hydraulic-parts.jpg` - Hydraulic systems category
- `electrical-parts.jpg` - Electrical components category
- `tires-wheels.jpg` - Tires and wheels category

### 🔧 Service Images (`/services/`)
- `forklift-maintenance.jpg` - Maintenance service image
- `spare-parts-service.jpg` - Spare parts service
- `maintenance-service.jpg` - Maintenance operations
- `repair-service.jpg` - Repair services
- `amc-service.jpg` - Annual maintenance contracts
- `forklift-service-team.jpg` - Service team photo

### 🌅 Background Images (`/background/`)
- `industrial-services-bg.jpg` - Services section background
- Additional subtle industrial textures

## 📋 Usage Guidelines

### ✅ Responsive Implementation
All images use Bootstrap's `img-fluid` class for responsiveness:
```html
<img src="assets/images/hero/hero-forklift-operation.jpg" 
     alt="Professional Forklift Operation" 
     class="img-fluid">
```

### 🎯 Hero Sections
Hero backgrounds use full coverage with object-fit:
```html
<img src="assets/images/hero/hero-forklift-operation.jpg" 
     alt="Professional Forklift Operation" 
     class="w-100 h-100 object-fit-cover">
```

### 📱 Mobile Optimization
- Images are optimized for web loading
- Proper aspect ratios maintained
- No stretching or distortion
- Responsive breakpoints handled

### 🔍 SEO Best Practices
- Descriptive alt tags for all images
- Semantic file naming
- Proper image dimensions
- Optimized file sizes

## 🚀 Angular Asset Path

All images use relative paths from the assets folder:
```html
<!-- Correct -->
<img src="assets/images/hero/hero-forklift-operation.jpg" alt="...">

<!-- Incorrect -->
<img src="/assets/images/hero/hero-forklift-operation.jpg" alt="...">
<img src="./assets/images/hero/hero-forklift-operation.jpg" alt="...">
```

## 📐 Image Specifications

### Hero Images
- **Dimensions**: 1920x1080px (16:9 ratio)
- **Format**: JPG (optimized)
- **Quality**: High resolution, web-optimized

### Product Images
- **Dimensions**: 400x300px (4:3 ratio)
- **Format**: JPG
- **Quality**: Product-focused, clear details

### Service Images
- **Dimensions**: 600x400px (3:2 ratio)
- **Format**: JPG
- **Quality**: Service operations, professional

### Background Images
- **Dimensions**: 1920x1080px
- **Format**: JPG
- **Quality**: Subtle, non-distracting

## 🎨 Industrial Theme

All images follow the industrial aesthetic:
- Steel grey and dark blue color palette
- Orange accent colors where appropriate
- Professional mechanical appearance
- Heavy machinery focus
- Clean, well-lit photography

## 🔄 Maintenance

### Adding New Images
1. Place in appropriate subfolder
2. Use descriptive filename
3. Update component references
4. Test responsiveness
5. Verify alt tags

### Image Optimization
- Compress images for web
- Maintain quality standards
- Use appropriate formats
- Test loading performance

## 📞 Support

For image-related issues:
1. Check file paths in components
2. Verify folder structure
3. Test image loading
4. Validate responsive behavior
