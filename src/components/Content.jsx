import { Component, Fragment } from "react";

class Content extends Component {
  constructor(props) {
    super(props);
    // 0 = початковий стан, 1 = основна схема елемента, 2 = інвертована схема
    this.state = {
      firstTargetStep: 0,
      secondTargetStep: 0,
    };

    this.handleFirstTargetClick = this.handleFirstTargetClick.bind(this);
    this.handleSecondTargetClick = this.handleSecondTargetClick.bind(this);
  }

  // Динамічний розрахунок цільових номерів: (n mod 10) + 1 та наступний
  getTargetIndices() {
    const { variant } = this.props;
    const firstIndex = (variant % 10) + 1;
    const secondIndex = firstIndex + 1;
    return { firstIndex, secondIndex };
  }

  handleFirstTargetClick() {
    this.setState((prevState) => ({
      firstTargetStep: prevState.firstTargetStep === 1 ? 2 : 1,
    }));
  }

  handleSecondTargetClick() {
    this.setState((prevState) => ({
      secondTargetStep: prevState.secondTargetStep === 1 ? 2 : 1,
    }));
  }

  // Повертає пропси інтерактивності для елемента, якщо його номер збігається з цільовим
  getElementInteractiveProps(orderNumber) {
    const { firstIndex, secondIndex } = this.getTargetIndices();
    const { colorSchemes } = this.props;
    const { firstTargetStep, secondTargetStep } = this.state;

    if (orderNumber === firstIndex) {
      const style =
        firstTargetStep === 1
          ? colorSchemes.first
          : firstTargetStep === 2
            ? colorSchemes.second
            : undefined;

      return {
        id: `target-element-${orderNumber}`,
        className: `interactive-element${firstTargetStep > 0 ? " is-colored" : ""}`,
        style,
        onClick: this.handleFirstTargetClick,
        title: `Елемент №${orderNumber} — натисніть для перемикання кольору`,
      };
    }

    if (orderNumber === secondIndex) {
      const style =
        secondTargetStep === 1
          ? colorSchemes.second
          : secondTargetStep === 2
            ? colorSchemes.first
            : undefined;

      return {
        className: `interactive-element target-element-${orderNumber}${secondTargetStep > 0 ? " is-colored" : ""}`,
        style,
        onClick: this.handleSecondTargetClick,
        title: `Елемент №${orderNumber} — натисніть для перемикання кольору`,
      };
    }

    return {};
  }

  // Рендерить наочний бейдж порядкового номера тільки біля 2 цільових елементів
  renderTargetBadge(orderNumber) {
    const { firstIndex, secondIndex } = this.getTargetIndices();
    if (orderNumber !== firstIndex && orderNumber !== secondIndex) {
      return null;
    }

    return <span className="target-badge">Елемент №{orderNumber}</span>;
  }

  render() {
    const { profile, startOrderIndex } = this.props;
    const { firstIndex, secondIndex } = this.getTargetIndices();

    // Послідовний розподіл порядкових номерів (починаючи з №2 після h2 у Header)
    let currentOrder = startOrderIndex;
    const birthOrder = currentOrder++;
    const educationOrder = currentOrder++;
    const hobbiesHeadingOrder = currentOrder++;
    const hobbiesOrders = profile.hobbies.map(() => currentOrder++);
    const favoritesHeadingOrder = currentOrder++;
    const favoritesOrders = profile.favorites.map(() => currentOrder++);
    const cityDescOrder = currentOrder++;

    return (
      <div className="bio-content">
        <aside className="variant-hint">
          Варіант {this.props.variant}: за формулою ({this.props.variant} mod 10) + 1 ={" "}
          {firstIndex} активними є елементи <strong>№{firstIndex}</strong> та{" "}
          <strong>№{secondIndex}</strong> (позначені мітками нижче — клікніть по них для зміни кольору).
        </aside>

        <p {...this.getElementInteractiveProps(birthOrder)}>
          {profile.birthInfo}
          {this.renderTargetBadge(birthOrder)}
        </p>

        <p {...this.getElementInteractiveProps(educationOrder)}>
          {profile.educationLines.map((line, idx) => (
            <Fragment key={line}>
              {idx > 0 && <br />}
              {line}
            </Fragment>
          ))}
          {this.renderTargetBadge(educationOrder)}
        </p>

        <h3 {...this.getElementInteractiveProps(hobbiesHeadingOrder)}>
          {profile.hobbiesTitle}
          {this.renderTargetBadge(hobbiesHeadingOrder)}
        </h3>
        <ul className="bio-list">
          {profile.hobbies.map((hobby, idx) => {
            const order = hobbiesOrders[idx];
            return (
              <li key={hobby} {...this.getElementInteractiveProps(order)}>
                {hobby}
                {this.renderTargetBadge(order)}
              </li>
            );
          })}
        </ul>

        <h3 {...this.getElementInteractiveProps(favoritesHeadingOrder)}>
          {profile.favoritesTitle}
          {this.renderTargetBadge(favoritesHeadingOrder)}
        </h3>
        <ol className="bio-list">
          {profile.favorites.map((item, idx) => {
            const order = favoritesOrders[idx];
            return (
              <li key={item} {...this.getElementInteractiveProps(order)}>
                {item}
                {this.renderTargetBadge(order)}
              </li>
            );
          })}
        </ol>

        <p {...this.getElementInteractiveProps(cityDescOrder)}>
          {profile.cityDescription}
          {this.renderTargetBadge(cityDescOrder)}
        </p>
      </div>
    );
  }
}

export default Content;